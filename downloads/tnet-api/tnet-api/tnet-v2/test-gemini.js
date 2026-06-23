const API_KEY = "AQ.Ab8RN6J7AVf13FAgHIDZB93iQ7RLfHJiJBsZPC-tVo097ML_qA";

async function testGemini() {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: "Say hello"
              }
            ]
          }
        ]
      })
    }
  );

  const data = await response.json();

  console.log(JSON.stringify(data, null, 2));
}

testGemini();
