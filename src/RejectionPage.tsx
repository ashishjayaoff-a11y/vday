import './RejectionPage.css';

interface RejectionPageProps {
  onTryAgain: () => void;
}

function RejectionPage({ onTryAgain }: RejectionPageProps) {
  return (
    <div className="rejection-page">
      <h1 className="rejection-title">Why are you like thissss</h1>
      <div className="sad-emoji">😢</div>
      <img src="/rejection-image.jpg" alt="Sad" className="rejection-image" />
      <button className="try-again-btn" onClick={onTryAgain}>
        Try Again? 💔
      </button>
    </div>
  );
}

export default RejectionPage;
