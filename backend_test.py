import requests
import sys
import json
from datetime import datetime

class RitualOSAPITester:
    def __init__(self, base_url="https://ritualdos.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.token = None
        self.admin_token = None
        self.user_id = None
        self.admin_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None, use_admin=False):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        # Add auth token if available
        if use_admin and self.admin_token:
            test_headers['Authorization'] = f'Bearer {self.admin_token}'
        elif self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
            
        if headers:
            test_headers.update(headers)

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=30)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=30)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=30)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return True, response.json() if response.content else {}
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}")
                self.failed_tests.append({
                    "test": name,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "response": response.text[:200]
                })
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "test": name,
                "error": str(e)
            })
            return False, {}

    def test_auth_flow(self):
        """Test authentication endpoints"""
        print("\n=== TESTING AUTHENTICATION ===")
        
        # Test signup
        test_user_email = f"test_user_{datetime.now().strftime('%H%M%S')}@test.com"
        success, response = self.run_test(
            "User Signup",
            "POST",
            "auth/signup",
            200,
            data={
                "email": test_user_email,
                "password": "TestPass123!",
                "full_name": "Test User"
            }
        )
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            self.user_id = response['user']['id']
            print(f"   User ID: {self.user_id}")
        
        # Test admin login
        success, response = self.run_test(
            "Admin Login",
            "POST",
            "auth/login",
            200,
            data={
                "email": "admin@ritualos.com",
                "password": "admin123"
            }
        )
        
        if success and 'access_token' in response:
            self.admin_token = response['access_token']
            self.admin_id = response['user']['id']
            print(f"   Admin ID: {self.admin_id}")
        
        # Test get current user
        if self.token:
            self.run_test("Get Current User", "GET", "auth/me", 200)

    def test_admin_endpoints(self):
        """Test admin-only endpoints"""
        print("\n=== TESTING ADMIN ENDPOINTS ===")
        
        if not self.admin_token:
            print("❌ No admin token available, skipping admin tests")
            return
        
        # Test analytics
        self.run_test("Get Analytics", "GET", "admin/analytics", 200, use_admin=True)
        
        # Test get all users
        self.run_test("Get All Users", "GET", "admin/users", 200, use_admin=True)

    def test_ai_chat(self):
        """Test AI chat functionality"""
        print("\n=== TESTING AI CHAT ===")
        
        if not self.token:
            print("❌ No user token available, skipping chat tests")
            return
        
        # Test chat with AI
        success, response = self.run_test(
            "AI Chat",
            "POST",
            "chat",
            200,
            data={
                "messages": [
                    {"role": "user", "content": "I'm feeling anxious about work. Can you help me?"}
                ]
            }
        )
        
        if success and 'message' in response:
            print(f"   AI Response: {response['message'][:100]}...")

    def test_ritual_generation(self):
        """Test ritual generation flow"""
        print("\n=== TESTING RITUAL GENERATION ===")
        
        if not self.token:
            print("❌ No user token available, skipping ritual tests")
            return
        
        # Generate a ritual
        success, response = self.run_test(
            "Generate Ritual",
            "POST",
            "rituals/generate",
            200,
            data={
                "primary_emotion": "anxiety",
                "intensity": 7,
                "context": "Work stress and upcoming deadlines"
            }
        )
        
        ritual_id = None
        if success and 'id' in response:
            ritual_id = response['id']
            print(f"   Generated Ritual: {response.get('title', 'Unknown')}")
        
        # Get rituals
        self.run_test("Get Rituals", "GET", "rituals", 200)
        
        # Test ritual actions if we have a ritual
        if ritual_id:
            self.run_test("Complete Ritual", "POST", f"rituals/{ritual_id}/complete", 200)
            self.run_test("Toggle Favorite", "POST", f"rituals/{ritual_id}/favorite", 200)

    def test_journey_flow(self):
        """Test journey creation and management"""
        print("\n=== TESTING JOURNEYS ===")
        
        if not self.token:
            print("❌ No user token available, skipping journey tests")
            return
        
        # Create a journey
        success, response = self.run_test(
            "Create Journey",
            "POST",
            "journeys/create",
            200,
            data={
                "goal": "Reduce anxiety and build confidence",
                "duration_days": 7
            }
        )
        
        journey_id = None
        if success and 'id' in response:
            journey_id = response['id']
            print(f"   Created Journey: {response.get('title', 'Unknown')}")
        
        # Get journeys
        self.run_test("Get Journeys", "GET", "journeys", 200)
        
        # Update journey progress if we have a journey
        if journey_id:
            self.run_test("Update Journey Progress", "POST", f"journeys/{journey_id}/progress", 200)

    def test_patterns_and_checkins(self):
        """Test patterns and check-ins"""
        print("\n=== TESTING PATTERNS & CHECK-INS ===")
        
        if not self.token:
            print("❌ No user token available, skipping patterns tests")
            return
        
        # Get patterns (might be empty for new user)
        self.run_test("Get Patterns", "GET", "patterns", 200)
        
        # Create a check-in (need a ritual first)
        # This might fail if no rituals exist, which is okay
        self.run_test("Get Check-ins", "GET", "checkins", 200)

    def run_all_tests(self):
        """Run all tests in sequence"""
        print("🚀 Starting RitualOS API Testing...")
        print(f"Base URL: {self.base_url}")
        
        # Run tests in order
        self.test_auth_flow()
        self.test_admin_endpoints()
        self.test_ai_chat()
        self.test_ritual_generation()
        self.test_journey_flow()
        self.test_patterns_and_checkins()
        
        # Print summary
        print(f"\n📊 TEST SUMMARY")
        print(f"Tests run: {self.tests_run}")
        print(f"Tests passed: {self.tests_passed}")
        print(f"Tests failed: {len(self.failed_tests)}")
        print(f"Success rate: {(self.tests_passed/self.tests_run)*100:.1f}%")
        
        if self.failed_tests:
            print(f"\n❌ FAILED TESTS:")
            for test in self.failed_tests:
                error_msg = test.get('error', f"Expected {test.get('expected')}, got {test.get('actual')}")
                print(f"  - {test['test']}: {error_msg}")
        
        return len(self.failed_tests) == 0

def main():
    tester = RitualOSAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())