#!/usr/bin/env python3
"""Script to automatically add basic docstrings to Python files."""

import re
from pathlib import Path


def add_module_docstring(file_path: Path) -> str:
    """Add a basic module docstring to a Python file."""
    with open(file_path, "r") as f:
        content = f.read()

    # Skip if already has docstring
    if content.strip().startswith('"""') or content.strip().startswith("'''"):
        return content

    # Generate docstring based on file path
    module_name = file_path.stem
    if module_name == "__init__":
        package_name = file_path.parent.name
        docstring = f'"""{package_name.title()} package."""\n\n'
    elif "endpoint" in str(file_path):
        docstring = f'"""{module_name.title()} API endpoints."""\n\n'
    elif "model" in str(file_path):
        docstring = f'"""{module_name.title()} data models."""\n\n'
    elif "service" in str(file_path):
        docstring = f'"""{module_name.title()} business logic."""\n\n'
    else:
        docstring = f'"""{module_name.title()} module."""\n\n'

    return docstring + content


def add_class_docstrings(content: str) -> str:
    """Add basic docstrings to classes."""
    lines = content.split("\n")
    result = []
    i = 0

    while i < len(lines):
        line = lines[i]
        result.append(line)

        # Look for class definitions
        if re.match(r"^class\s+(\w+)", line):
            class_name = re.match(r"^class\s+(\w+)", line).group(1)
            # Check if next non-empty line is a docstring
            j = i + 1
            while j < len(lines) and lines[j].strip() == "":
                result.append(lines[j])
                j += 1

            if j < len(lines) and not lines[j].strip().startswith(('"""', "'''")):
                # Add docstring
                indent = "    "
                result.append(f'{indent}"""{class_name} model."""')
                result.append("")

            i = j - 1

        i += 1

    return "\n".join(result)


def process_file(file_path: Path):
    """Process a single Python file to add docstrings."""
    print(f"Processing {file_path}")

    # Add module docstring
    content = add_module_docstring(file_path)

    # Add class docstrings
    content = add_class_docstrings(content)

    # Write back
    with open(file_path, "w") as f:
        f.write(content)


def main():
    """Process all Python files and add basic docstrings."""
    backend_dir = Path(__file__).parent.parent / "backend"

    for py_file in backend_dir.rglob("*.py"):
        if "test_" not in py_file.name and "__pycache__" not in str(py_file):
            process_file(py_file)

    print("Done adding basic docstrings!")


if __name__ == "__main__":
    main()
