import { useState } from 'react';
import './App.css';

// A temporary list of Korean baby nicknames (태명)
const babyNames = [
  '행복이 (Haengbok-i)', '사랑이 (Sarang-i)', '축복이 (Chukbok-i)', 
  '건강이 (Geongang-i)', '희망이 (Huimang-i)', '기쁨이 (Gippeum-i)',
  '튼튼이 (Teunteun-i)', '반짝이 (Banjjak-i)', '스마일 (Smile)',
  '대박이 (Daebak-i)'
];

function App() {
  const [wish, setWish] = useState('');
  const [generatedName, setGeneratedName] = useState('');

  const handleGenerateName = () => {
    // For now, it picks a random name. Later, this can use the 'wish' input.
    const randomIndex = Math.floor(Math.random() * babyNames.length);
    setGeneratedName(babyNames[randomIndex]);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>AI가 지어주는 우리아이 태명</h1>
        <p>아이가 어떤 사람으로 자라길 바라나요? <br/>소망을 적어주시면 AI가 예쁜 태명을 지어드려요.</p>
      </header>
      
      <main>
        <div className="wish-input-section">
          <textarea
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            className="wish-textarea"
            placeholder="예시) 지혜롭고 상상력이 풍부한 아이로 자라면 좋겠어요."
            rows={5}
          />
        </div>

        <button onClick={handleGenerateName} className="generate-button">
          태명 생성하기
        </button>

        {generatedName && (
          <div className="name-display-section">
            <h2>AI가 추천하는 태명은...</h2>
            <p className="generated-name">{generatedName}</p>
            <p className="sub-text">이름이 마음에 드시나요?</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
