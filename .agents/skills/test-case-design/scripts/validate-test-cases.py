
#!/usr/bin/env python3

"""
Test Case Markdown Validator

Usage:
    python validate-test-cases.py test-cases.md

Exit codes:
    0 = Validation successful
    1 = Validation errors found
    2 = File or execution error
"""

import argparse
import re
import sys
from pathlib import Path


VALID_PRIORITIES = {
    "critical",
    "high",
    "medium",
    "low",
}

VALID_STATUSES = {
    "not run",
    "pass",
    "fail",
    "blocked",
}

REQUIRED_FIELDS = [
    "Test Case ID",
    "Requirement ID",
    "Module",
    "Priority",
    "Test Type",
    "Status",
]

ID_PATTERN = re.compile(
    r"TC-[A-Z0-9]+-\d{3,}",
    re.IGNORECASE,
)

REQUIREMENT_PATTERN = re.compile(
    r"REQ-[A-Z0-9]+-\d{3,}",
    re.IGNORECASE,
)


def extract_test_cases(content):
    """Extract test case sections from Markdown."""

    pattern = re.compile(
        r"^###\s+(TC-[A-Z0-9]+-\d+):\s*(.+)$",
        re.IGNORECASE | re.MULTILINE,
    )

    matches = list(pattern.finditer(content))
    test_cases = []

    for index, match in enumerate(matches):
        start = match.start()
        end = (
            matches[index + 1].start()
            if index + 1 < len(matches)
            else len(content)
        )

        test_cases.append({
            "id": match.group(1),
            "title": match.group(2).strip(),
            "content": content[start:end],
        })

    return test_cases


def extract_field(section, field):
    """Extract a field value from a Markdown table."""

    pattern = re.compile(
        rf"^\|\s*{re.escape(field)}\s*\|\s*(.*?)\s*\|$",
        re.IGNORECASE | re.MULTILINE,
    )

    match = pattern.search(section)

    return match.group(1).strip() if match else None


def validate_test_case(test_case):
    """Validate one test case."""

    errors = []
    case_id = test_case["id"]
    title = test_case["title"]
    section = test_case["content"]

    for field in REQUIRED_FIELDS:
        value = extract_field(section, field)

        if not value:
            errors.append(
                f"{case_id}: Missing required field '{field}'."
            )

    declared_id = extract_field(section, "Test Case ID")

    if declared_id and declared_id != case_id:
        errors.append(
            f"{case_id}: Heading ID does not match table ID."
        )

    if not title or title.startswith("["):
        errors.append(
            f"{case_id}: Missing or placeholder test case title."
        )

    requirement_id = extract_field(
        section,
        "Requirement ID",
    )

    if requirement_id and not REQUIREMENT_PATTERN.fullmatch(
        requirement_id
    ):
        errors.append(
            f"{case_id}: Invalid requirement ID format."
        )

    priority = extract_field(section, "Priority")

    if priority and priority.lower() not in VALID_PRIORITIES:
        errors.append(
            f"{case_id}: Invalid priority '{priority}'."
        )

    status = extract_field(section, "Status")

    if status and status.lower() not in VALID_STATUSES:
        errors.append(
            f"{case_id}: Invalid status '{status}'."
        )

    if not re.search(
        r"\*\*Preconditions:\*\*",
        section,
        re.IGNORECASE,
    ):
        errors.append(
            f"{case_id}: Missing Preconditions section."
        )

    if not re.search(
        r"\*\*Test Steps:\*\*",
        section,
        re.IGNORECASE,
    ):
        errors.append(
            f"{case_id}: Missing Test Steps section."
        )

    if not re.search(
        r"\*\*Test Data:\*\*",
        section,
        re.IGNORECASE,
    ):
        errors.append(
            f"{case_id}: Missing Test Data section."
        )

    if not re.search(
        r"\*\*Expected Result[s]?:\*\*|"
        r"\|\s*Expected Result\s*\|",
        section,
        re.IGNORECASE,
    ):
        errors.append(
            f"{case_id}: Missing Expected Result."
        )

    if not re.search(
        r"^\|\s*\d+\s*\|",
        section,
        re.MULTILINE,
    ):
        errors.append(
            f"{case_id}: No numbered test steps found."
        )

    return errors


def validate_document(content):
    """Validate the complete Markdown document."""

    errors = []
    test_cases = extract_test_cases(content)

    if not test_cases:
        return [
            "No test cases found. Expected headings such as "
            "'### TC-AUTH-001: Valid Login'."
        ]

    seen_ids = set()

    for test_case in test_cases:
        case_id = test_case["id"].upper()

        if not ID_PATTERN.fullmatch(case_id):
            errors.append(
                f"{case_id}: Invalid test case ID format."
            )

        if case_id in seen_ids:
            errors.append(
                f"{case_id}: Duplicate test case ID."
            )

        seen_ids.add(case_id)

        errors.extend(
            validate_test_case(test_case)
        )

    return errors


def main():
    parser = argparse.ArgumentParser(
        description="Validate Markdown test cases."
    )

    parser.add_argument(
        "file",
        type=Path,
        help="Path to the Markdown test case document.",
    )

    args = parser.parse_args()

    if not args.file.exists():
        print(f"ERROR: File not found: {args.file}")
        return 2

    if not args.file.is_file():
        print(f"ERROR: Not a file: {args.file}")
        return 2

    try:
        content = args.file.read_text(encoding="utf-8")

        errors = validate_document(content)

        if errors:
            print("\nTEST CASE VALIDATION FAILED\n")

            for error in errors:
                print(f"[ERROR] {error}")

            print(f"\nTotal errors: {len(errors)}")
            return 1

        test_cases = extract_test_cases(content)

        print("\nTEST CASE VALIDATION PASSED")
        print(f"Total test cases: {len(test_cases)}")
        print("All structural checks passed.")

        return 0

    except OSError as error:
        print(f"ERROR: Unable to read file: {error}")
        return 2


if __name__ == "__main__":
    sys.exit(main())
