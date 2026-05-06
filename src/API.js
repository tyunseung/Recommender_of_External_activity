async function getRecommendation(userProfile, activities) {
  const apiKey = process.env.REACT_APP_GROQ_API_KEY;
  const url = `https://api.groq.com/openai/v1/chat/completions`;

  const prompt = `
    당신은 대학생 대외활동 추천 전문가입니다.
    
    [사용자 정보]
    전공: ${userProfile.major}
    관심사: ${userProfile.interests}
    지역: ${userProfile.region}
    
    [대외활동 목록]
    ${JSON.stringify(activities, null, 2)}
    
    위 목록 중 사용자에게 가장 적합한 활동 2개를 골라서
    각각 추천 이유를 2~3문장으로 설명해주세요.
  `;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }]
    })
  });

  const data = await response.json();
  console.log("API 응답 전체:", data);

  if (data.error) {
    throw new Error("API 오류: " + data.error.message);
  }

  return data.choices[0].message.content;
}

export default getRecommendation;