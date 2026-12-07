import './App.css';
import { Routes, Route } from "react-router-dom";
import PortfolioPage from './Pages/Portfolio/PortfolioPage';
import { HomePage } from './Pages/Home/HomePage';
import QuizPage from './Pages/Quiz/QuizPage';
import QuizIntro from './Pages/Quiz/Pages/Intro/QuizIntro';
import QuizPanel from './Pages/Quiz/Components/QuizPanel';
import QuizEnd from './Pages/Quiz/Pages/Conclusion/QuizEnd';
import { DescriptorsPage } from './Pages/Quiz/Pages/Powers/QuizDescriptors';
import QuizComplications from './Pages/Quiz/Pages/Complications/QuizComplications';
import PersonalQuiz from './Pages/Quiz/Pages/Personal/PersonalQuiz';
import CreditsModal from './Pages/Credits/Credits';
import AppVersion from './Pages/SoftwareVersion/AppVersionModal';
import CharacterConfigPage from './Pages/CharacterConfig/CharacterConfigPage';
import InfoWindow from './Pages/Information/InfoWindow';
import { ThemeProvider } from './Components/Context/SheetThemeProvider';
import WebMenuBar from './Components/WebMenuBar/WebMenuBar';

export default function App() {

  return (<>
  <WebMenuBar />
  <main id="App">
    {/* Tema para Fichas */}
    <ThemeProvider>
      <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/config" element={<CharacterConfigPage />} /> 
          <Route path="/port" element={<PortfolioPage />} /> 
          <Route path="/quiz" element={<QuizPage />} >
            <Route index element={<QuizIntro />} />
            <Route path="choices" element={<QuizPanel />} />
            <Route path="descriptors" element={<DescriptorsPage />} />
            <Route path="personal" element={<PersonalQuiz />} />
            <Route path="complications" element={<QuizComplications />} />
            <Route path="end" element={<QuizEnd />} />
          </Route>
      </Routes>
    </ThemeProvider>
    <CreditsModal />
    <AppVersion />
    <InfoWindow />
  </main>
  </>
  );
}