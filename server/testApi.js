
async function testApi() {
    try {
        const res = await fetch("http://localhost:5001/api/auth/pending-users");
        const data = await res.json();
        console.log("✅ API Response:", JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("❌ API Error:", error.message);
    }
}

testApi();
