# Save this as test.py in your supply-chain-project folder
# Run it with: python test.py

print("=" * 50)
print("DIAGNOSTIC TEST")
print("=" * 50)

# Test 1: Python works
print("\n✓ Python is working!")

# Test 2: Check imports
print("\nTesting imports...")
try:
    import flask
    print("✓ Flask installed")
except ImportError as e:
    print(f"✗ Flask NOT installed: {e}")
    print("  Run: pip install flask")

try:
    import pandas
    print("✓ Pandas installed")
except ImportError as e:
    print(f"✗ Pandas NOT installed: {e}")
    print("  Run: pip install pandas")

try:
    import numpy
    print("✓ NumPy installed")
except ImportError as e:
    print(f"✗ NumPy NOT installed: {e}")
    print("  Run: pip install numpy")

try:
    import scipy
    print("✓ SciPy installed")
except ImportError as e:
    print(f"✗ SciPy NOT installed: {e}")
    print("  Run: pip install scipy")

try:
    import sklearn
    print("✓ Scikit-learn installed")
except ImportError as e:
    print(f"✗ Scikit-learn NOT installed: {e}")
    print("  Run: pip install scikit-learn")

try:
    from flask_cors import CORS
    print("✓ Flask-CORS installed")
except ImportError as e:
    print(f"✗ Flask-CORS NOT installed: {e}")
    print("  Run: pip install flask-cors")

print("\n" + "=" * 50)
print("NEXT STEPS:")
print("=" * 50)
print("1. If all show ✓, your imports are good")
print("2. If any show ✗, run the pip install command shown")
print("3. After installing, run this test again")
print("4. Then try: python app.py")
print("=" * 50)