import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('vocabulary');
  const [words, setWords] = useState([]);
  const [eng, setEng] = useState('');
  const [rus, setRus] = useState('');
  const [test, setTest] = useState(null);
  const [answer, setAnswer] = useState('');
  const [egeTasks, setEgeTasks] = useState([]);
  const [ogeTasks, setOgeTasks] = useState([]);
  const [currentTask, setCurrentTask] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [testResults, setTestResults] = useState([]);

  // Загрузка данных при первом рендере
  useEffect(() => {
    const savedWords = JSON.parse(localStorage.getItem('englishWords')) || [
      // Основные глаголы (20 слов)
      { eng: 'understand', rus: 'понимать' },
      { eng: 'develop', rus: 'развивать' },
      { eng: 'achieve', rus: 'достигать' },
      { eng: 'consider', rus: 'считать' },
      { eng: 'create', rus: 'создавать' },
      { eng: 'improve', rus: 'улучшать' },
      { eng: 'require', rus: 'требовать' },
      { eng: 'provide', rus: 'обеспечивать' },
      { eng: 'include', rus: 'включать' },
      { eng: 'continue', rus: 'продолжать' },
      { eng: 'decide', rus: 'решать' },
      { eng: 'discuss', rus: 'обсуждать' },
      { eng: 'explain', rus: 'объяснять' },
      { eng: 'prepare', rus: 'готовить' },
      { eng: 'realize', rus: 'осознавать' },
      { eng: 'receive', rus: 'получать' },
      { eng: 'suggest', rus: 'предлагать' },
      { eng: 'support', rus: 'поддерживать' },
      { eng: 'believe', rus: 'верить' },
      { eng: 'complete', rus: 'завершать' },

      // Академическая лексика (20 слов)
      { eng: 'knowledge', rus: 'знание' },
      { eng: 'education', rus: 'образование' },
      { eng: 'research', rus: 'исследование' },
      { eng: 'analysis', rus: 'анализ' },
      { eng: 'theory', rus: 'теория' },
      { eng: 'method', rus: 'метод' },
      { eng: 'process', rus: 'процесс' },
      { eng: 'system', rus: 'система' },
      { eng: 'structure', rus: 'структура' },
      { eng: 'concept', rus: 'концепция' },
      { eng: 'principle', rus: 'принцип' },
      { eng: 'approach', rus: 'подход' },
      { eng: 'strategy', rus: 'стратегия' },
      { eng: 'technique', rus: 'техника' },
      { eng: 'evidence', rus: 'доказательство' },
      { eng: 'source', rus: 'источник' },
      { eng: 'data', rus: 'данные' },
      { eng: 'information', rus: 'информация' },
      { eng: 'resource', rus: 'ресурс' },
      { eng: 'environment', rus: 'окружение' },

      // Прилагательные (20 слов)
      { eng: 'important', rus: 'важный' },
      { eng: 'different', rus: 'разный' },
      { eng: 'difficult', rus: 'трудный' },
      { eng: 'possible', rus: 'возможный' },
      { eng: 'necessary', rus: 'необходимый' },
      { eng: 'significant', rus: 'значительный' },
      { eng: 'various', rus: 'различный' },
      { eng: 'similar', rus: 'похожий' },
      { eng: 'traditional', rus: 'традиционный' },
      { eng: 'modern', rus: 'современный' },
      { eng: 'global', rus: 'глобальный' },
      { eng: 'local', rus: 'местный' },
      { eng: 'social', rus: 'социальный' },
      { eng: 'cultural', rus: 'культурный' },
      { eng: 'economic', rus: 'экономический' },
      { eng: 'political', rus: 'политический' },
      { eng: 'historical', rus: 'исторический' },
      { eng: 'scientific', rus: 'научный' },
      { eng: 'technical', rus: 'технический' },
      { eng: 'professional', rus: 'профессиональный' },

      // Существительные (20 слов)
      { eng: 'government', rus: 'правительство' },
      { eng: 'company', rus: 'компания' },
      { eng: 'community', rus: 'сообщество' },
      { eng: 'population', rus: 'население' },
      { eng: 'development', rus: 'развитие' },
      { eng: 'management', rus: 'управление' },
      { eng: 'organization', rus: 'организация' },
      { eng: 'situation', rus: 'ситуация' },
      { eng: 'experience', rus: 'опыт' },
      { eng: 'opportunity', rus: 'возможность' },
      { eng: 'challenge', rus: 'вызов' },
      { eng: 'problem', rus: 'проблема' },
      { eng: 'solution', rus: 'решение' },
      { eng: 'decision', rus: 'решение' },
      { eng: 'result', rus: 'результат' },
      { eng: 'effect', rus: 'эффект' },
      { eng: 'change', rus: 'изменение' },
      { eng: 'growth', rus: 'рост' },
      { eng: 'level', rus: 'уровень' },
      { eng: 'quality', rus: 'качество' },

      // Дополнительные слова (20 слов)
      { eng: 'however', rus: 'однако' },
      { eng: 'therefore', rus: 'поэтому' },
      { eng: 'although', rus: 'хотя' },
      { eng: 'despite', rus: 'несмотря на' },
      { eng: 'according to', rus: 'согласно' },
      { eng: 'in addition', rus: 'кроме того' },
      { eng: 'furthermore', rus: 'более того' },
      { eng: 'meanwhile', rus: 'тем временем' },
      { eng: 'consequently', rus: 'следовательно' },
      { eng: 'otherwise', rus: 'иначе' },
      { eng: 'throughout', rus: 'на протяжении' },
      { eng: 'within', rus: 'в пределах' },
      { eng: 'without', rus: 'без' },
      { eng: 'among', rus: 'среди' },
      { eng: 'between', rus: 'между' },
      { eng: 'during', rus: 'в течение' },
      { eng: 'beyond', rus: 'за пределами' },
      { eng: 'toward', rus: 'по направлению к' },
      { eng: 'against', rus: 'против' },
      { eng: 'through', rus: 'через' }
    ];
    setWords(savedWords);

    // Расширенные задания ЕГЭ
    const egeExamples = [
      {
        id: 1,
        type: 'grammar',
        question: 'Choose the correct option: If I ___ you, I would study more.',
        options: ['am', 'was', 'were', 'be'],
        correct: 2,
        explanation: 'В условных предложениях второго типа используется were для всех лиц'
      },
      {
        id: 2,
        type: 'reading',
        question: 'Read the text and answer: What is the main idea?',
        text: 'Global warming is one of the most serious problems facing humanity today. Scientists agree that human activities are primarily responsible for climate change through the emission of greenhouse gases.',
        options: ['A) Technology development', 'B) Climate change', 'C) Economic growth', 'D) Education problems'],
        correct: 1,
        explanation: 'Текст посвящен проблеме глобального потепления и изменения климата'
      },
      {
        id: 3,
        type: 'vocabulary',
        question: 'Choose the synonym for "significant":',
        options: ['A) small', 'B) important', 'C) simple', 'D) usual'],
        correct: 1,
        explanation: 'Significant означает "значительный, важный"'
      },
      {
        id: 4,
        type: 'grammar',
        question: 'Complete the sentence: By next year, she ___ English for five years.',
        options: ['A) will study', 'B) will have studied', 'C) will be studying', 'D) studies'],
        correct: 1,
        explanation: 'Future Perfect используется для действий, которые завершатся к определенному моменту в будущем'
      },
      {
        id: 5,
        type: 'writing',
        question: 'Choose the correct formal ending for a letter:',
        options: ['A) See you soon!', 'B) Yours faithfully,', 'C) Bye!', 'D) Cheers!'],
        correct: 1,
        explanation: 'Yours faithfully, - формальное завершение письма, когда имя адресата неизвестно'
      },
      {
        id: 6,
        type: 'listening',
        question: 'What would the speaker most likely agree with?',
        text: 'Many people believe that online education is less effective than traditional learning. However, research shows that students often perform better in digital environments.',
        options: ['A) Online education is ineffective', 'B) Traditional learning is always better', 'C) Digital learning can be beneficial', 'D) Research is unreliable'],
        correct: 2,
        explanation: 'Спикер приводит исследование, показывающее преимущества цифрового обучения'
      }
    ];

    // Расширенные задания ОГЭ
    const ogeExamples = [
      {
        id: 1,
        type: 'listening',
        question: 'Listen and choose: What does Peter want to buy?',
        options: ['A book', 'A computer', 'A bicycle', 'A phone'],
        correct: 2,
        explanation: 'В диалоге Питер говорит о покупке велосипеда'
      },
      {
        id: 2,
        type: 'grammar',
        question: 'Complete the sentence: She ___ to school every day.',
        options: ['go', 'goes', 'going', 'went'],
        correct: 1,
        explanation: 'В настоящем простом времени с she/he/it добавляется -s'
      },
      {
        id: 3,
        type: 'reading',
        question: 'What is the text mainly about?',
        text: 'The Internet has revolutionized communication. People can now connect instantly across the world through various platforms and applications.',
        options: ['A) History of computers', 'B) Internet communication', 'C) Mobile phones', 'D) Social media'],
        correct: 1,
        explanation: 'Текст рассказывает о революции в общении благодаря интернету'
      },
      {
        id: 4,
        type: 'vocabulary',
        question: 'Choose the correct word: I need to ___ for the exam.',
        options: ['A) study', 'B) studying', 'C) studied', 'D) studies'],
        correct: 0,
        explanation: 'После need to используется инфинитив без to'
      },
      {
        id: 5,
        type: 'writing',
        question: 'How would you start a formal email?',
        options: ['A) Hey!', 'B) Dear Mr. Smith,', 'C) Hi there!', 'D) Hello!'],
        correct: 1,
        explanation: 'Dear Mr. Smith, - формальное начало письма'
      },
      {
        id: 6,
        type: 'speaking',
        question: 'Which question is grammatically correct?',
        options: ['A) Where you live?', 'B) Where do you live?', 'C) Where does you live?', 'D) Where are you live?'],
        correct: 1,
        explanation: 'В вопросах в Present Simple используется вспомогательный глагол do/does'
      },
      {
        id: 7,
        type: 'grammar',
        question: 'Choose the correct form: There ___ many students in the class.',
        options: ['A) is', 'B) are', 'C) be', 'D) am'],
        correct: 1,
        explanation: 'С существительным во множественном числе students используется are'
      },
      {
        id: 8,
        type: 'vocabulary',
        question: 'What is the opposite of "expensive"?',
        options: ['A) cheap', 'B) rich', 'C) beautiful', 'D) large'],
        correct: 0,
        explanation: 'Противоположность expensive - cheap'
      }
    ];

    setEgeTasks(egeExamples);
    setOgeTasks(ogeExamples);
  }, []);

  // Сохранение слов в localStorage
  useEffect(() => {
    localStorage.setItem('englishWords', JSON.stringify(words));
  }, [words]);

  const addWord = () => {
    if (eng && rus) {
      const newWord = { eng: eng.toLowerCase(), rus: rus.toLowerCase() };
      setWords([...words, newWord]);
      setEng('');
      setRus('');
    }
  };

  const deleteWord = (index) => {
    const newWords = words.filter((_, i) => i !== index);
    setWords(newWords);
  };

  const startTest = () => {
    if (words.length === 0) {
      alert('Добавьте слова для тестирования!');
      return;
    }
    const random = words[Math.floor(Math.random() * words.length)];
    setTest(random);
    setAnswer('');
  };

  const checkAnswer = () => {
    if (answer.toLowerCase() === test.eng.toLowerCase()) {
      alert('✅ Правильно!');
      setTestResults([...testResults, { word: test, correct: true }]);
      setTest(null);
    } else {
      alert(`❌ Неправильно! Правильный ответ: ${test.eng}`);
      setTestResults([...testResults, { word: test, correct: false }]);
    }
  };

  const startExamTask = (task, examType) => {
    setCurrentTask({ ...task, examType });
    setUserAnswer('');
  };

  const checkExamAnswer = (selectedIndex) => {
    const isCorrect = selectedIndex === currentTask.correct;
    if (isCorrect) {
      alert(`✅ Верно! ${currentTask.explanation}`);
    } else {
      alert(`❌ Неверно! ${currentTask.explanation}`);
    }
    setCurrentTask(null);
  };

  const clearTestResults = () => {
    setTestResults([]);
  };

  const getCorrectAnswersCount = () => {
    return testResults.filter(result => result.correct).length;
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🎓 Английский язык</h1>
        <p>Подготовка к ЕГЭ и ОГЭ | Словарь: {words.length} слов</p>
      </header>

      <nav className="tabs">
        <button 
          className={activeTab === 'vocabulary' ? 'active' : ''}
          onClick={() => setActiveTab('vocabulary')}
        >
          📚 Словарь
        </button>
        <button 
          className={activeTab === 'ege' ? 'active' : ''}
          onClick={() => setActiveTab('ege')}
        >
          🎯 Подготовка к ЕГЭ
        </button>
        <button 
          className={activeTab === 'oge' ? 'active' : ''}
          onClick={() => setActiveTab('oge')}
        >
          📝 Подготовка к ОГЭ
        </button>
        <button 
          className={activeTab === 'practice' ? 'active' : ''}
          onClick={() => setActiveTab('practice')}
        >
          💪 Практика
        </button>
      </nav>

      <div className="content">
        {activeTab === 'vocabulary' && (
          <div className="tab-content">
            <div className="row">
              <div className="column">
                <div className="block">
                  <h2>➕ Добавить слово</h2>
                  <input 
                    value={eng}
                    onChange={e => setEng(e.target.value)}
                    placeholder="Английское слово"
                  />
                  <input 
                    value={rus}
                    onChange={e => setRus(e.target.value)}
                    placeholder="Русский перевод"
                  />
                  <button onClick={addWord}>Добавить в словарь</button>
                  
                  <div className="stats">
                    <p>Всего слов: <strong>{words.length}</strong></p>
                    <p>Правильных ответов: <strong>{getCorrectAnswersCount()}</strong> из <strong>{testResults.length}</strong></p>
                    {testResults.length > 0 && (
                      <button className="clear-btn" onClick={clearTestResults}>
                        Очистить результаты
                      </button>
                    )}
                  </div>
                </div>

                <div className="block">
                  <h2>🎯 Проверка знаний</h2>
                  <button onClick={startTest}>Случайное слово</button>
                  
                  {test && (
                    <div className="test">
                      <p>Переведи: <strong>{test.rus}</strong></p>
                      <input 
                        value={answer}
                        onChange={e => setAnswer(e.target.value)}
                        placeholder="Напиши перевод на английском"
                        onKeyPress={e => e.key === 'Enter' && checkAnswer()}
                      />
                      <button onClick={checkAnswer}>Проверить</button>
                    </div>
                  )}
                </div>
              </div>

              <div className="column">
                <div className="block">
                  <h2>📖 Мой словарь ({words.length} слов)</h2>
                  <div className="words-list">
                    {words.map((word, i) => (
                      <div key={i} className="word">
                        <span className="eng">{word.eng}</span> - 
                        <span className="rus">{word.rus}</span>
                        <button 
                          className="delete-btn"
                          onClick={() => deleteWord(i)}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ege' && (
          <div className="tab-content">
            <div className="exam-info">
              <h2>ЕГЭ по английскому языку</h2>
              <p>🕒 Письменная часть: 3 часа 10 минут | 🎤 Устная часть: 15 минут</p>
              <div className="exam-structure">
                <h3>Структура экзамена:</h3>
                <ul>
                  <li>Аудирование (9 заданий)</li>
                  <li>Чтение (9 заданий)</li>
                  <li>Грамматика и лексика (20 заданий)</li>
                  <li>Письмо (2 задания)</li>
                  <li>Говорение (4 задания)</li>
                </ul>
              </div>
            </div>
            
            <div className="tasks-grid">
              {egeTasks.map(task => (
                <div key={task.id} className="task-card">
                  <div className={`task-type ${task.type}`}>{task.type}</div>
                  <h3>Задание {task.id}</h3>
                  <p>{task.question}</p>
                  {task.text && <div className="task-text">{task.text}</div>}
                  <button 
                    className="start-task-btn"
                    onClick={() => startExamTask(task, 'ege')}
                  >
                    Начать задание →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'oge' && (
          <div className="tab-content">
            <div className="exam-info">
              <h2>ОГЭ по английскому языку</h2>
              <p>🕒 Письменная часть: 2 часа | 🎤 Устная часть: 15 минут</p>
              <div className="exam-structure">
                <h3>Структура экзамена:</h3>
                <ul>
                  <li>Аудирование (8 заданий)</li>
                  <li>Чтение (8 заданий)</li>
                  <li>Грамматика и лексика (9 заданий)</li>
                  <li>Письмо (1 задание)</li>
                  <li>Говорение (3 задания)</li>
                </ul>
              </div>
            </div>
            
            <div className="tasks-grid">
              {ogeTasks.map(task => (
                <div key={task.id} className="task-card">
                  <div className={`task-type ${task.type}`}>{task.type}</div>
                  <h3>Задание {task.id}</h3>
                  <p>{task.question}</p>
                  {task.text && <div className="task-text">{task.text}</div>}
                  <button 
                    className="start-task-btn"
                    onClick={() => startExamTask(task, 'oge')}
                  >
                    Начать задание →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'practice' && (
          <div className="tab-content">
            <div className="practice-header">
              <h2>💪 Интенсивная практика</h2>
              <p>Регулярные тренировки - ключ к успеху на экзамене!</p>
            </div>

            <div className="practice-grid">
              <div className="practice-card">
                <h3>📝 Грамматический тренажер</h3>
                <p>Отработайте времена, пассивный залог, условные предложения</p>
                <button onClick={() => setActiveTab('ege')}>Начать тренировку</button>
              </div>

              <div className="practice-card">
                <h3>🎧 Аудирование</h3>
                <p>Тренируйте восприятие английской речи на слух</p>
                <button onClick={() => setActiveTab('oge')}>Слушать задания</button>
              </div>

              <div className="practice-card">
                <h3>📖 Чтение</h3>
                <p>Работа с текстами разных стилей и уровней сложности</p>
                <button onClick={() => setActiveTab('ege')}>Читать тексты</button>
              </div>

              <div className="practice-card">
                <h3>✍️ Письмо</h3>
                <p>Научитесь писать эссе, письма и сочинения</p>
                <button onClick={() => setActiveTab('ege')}>Практиковать письмо</button>
              </div>

              <div className="practice-card">
                <h3>🗣️ Говорение</h3>
                <p>Тренировка монологов и диалогов для устной части</p>
                <button onClick={() => setActiveTab('oge')}>Тренировать речь</button>
              </div>

              <div className="practice-card">
                <h3>📊 Прогресс</h3>
                <p>Ваши результаты: {getCorrectAnswersCount()} из {testResults.length} правильных ответов</p>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{width: `${testResults.length ? (getCorrectAnswersCount() / testResults.length) * 100 : 0}%`}}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Модальное окно для заданий */}
      {currentTask && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{currentTask.examType === 'ege' ? 'ЕГЭ' : 'ОГЭ'} - {currentTask.type}</h3>
              <span className="task-id">Задание {currentTask.id}</span>
            </div>
            
            <div className="modal-content">
              <p>{currentTask.question}</p>
              {currentTask.text && <div className="task-text">{currentTask.text}</div>}
              
              <div className="options">
                {currentTask.options.map((option, index) => (
                  <button
                    key={index}
                    className="option-btn"
                    onClick={() => checkExamAnswer(index)}
                  >
                    <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <button 
              className="close-btn"
              onClick={() => setCurrentTask(null)}
            >
              Закрыть
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;