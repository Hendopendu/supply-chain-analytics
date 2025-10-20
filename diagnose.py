#!/usr/bin/env python3
"""
Diagnostic script to find which package is missing
Save as: diagnose.py
Run with: python diagnose.py
"""

import sys
import subprocess

print("\n" * 3)
print("█" * 70)
print("█ DIAGNOSTIC SCRIPT - Finding Missing Packages")
print("█" * 70)

# Check Python version
print(f"\n[1/8] Python Version: {sys.version}")
print(f"      Executable: {sys.executable}")

# List of packages to check
packages = [
    ('flask', 'Flask'),
    ('flask_cors', 'flask-cors'),
    ('pandas', 'pandas'),
    ('numpy', 'numpy'),
    ('scipy', 'scipy'),
    ('sklearn', 'scikit-learn'),
]

installed_count = 0
missing_packages = []

print("\n" + "█" * 70)
print("█ CHECKING INSTALLED PACKAGES")
print("█" * 70)

for i, (import_name, pip_name) in enumerate(packages, start=2):
    try:
        __import__(import_name)
        print(f"\n[{i}/8] ✓ {pip_name:20} - INSTALLED")
        installed_count += 1
    except ImportError as e:
        print(f"\n[{i}/8] ✗ {pip_name:20} - MISSING")
        print(f"       Error: {e}")
        missing_packages.append(pip_name)

# Summary
print("\n" + "█" * 70)
print("█ SUMMARY")
print("█" * 70)
print(f"\nInstalled: {installed_count}/{len(packages)}")
print(f"Missing:   {len(missing_packages)}/{len(packages)}")

if missing_packages:
    print("\n⚠️  MISSING PACKAGES DETECTED!")
    print("\nRun this command to fix:")
    install_cmd = "pip install " + " ".join(missing_packages)
    print(f"\n{install_cmd}\n")
    
    print("After installing, run this command again:")
    print("python diagnose.py\n")
    
    sys.exit(1)
else:
    print("\n✓ ALL PACKAGES INSTALLED!")
    print("\nYou can now run:")
    print("python app.py\n")
    sys.exit(0)