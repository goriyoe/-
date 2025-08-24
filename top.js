document.addEventListener("DOMContentLoaded", () => {
  const gatherButton = document.querySelector('.search button');
  const heroContent = document.getElementById('hero-content');
  const progressContainer = document.getElementById('progress-container');
  const progressBar = document.getElementById('progress-bar-inner');
  const progressText = document.getElementById('progress-text');

  gatherButton.addEventListener('click', () => {
    // 既存のコンテンツを非表示にする
    heroContent.style.display = 'none';

    // プログレスバーを表示し、アニメーションを開始する
    progressContainer.style.display = 'block';

    let width = 0;
    const targetWidth = 100; // 完了までの目標パーセンテージ

    const main = setInterval(frame, 50);

    function frame() {
      if (width >= targetWidth) {
        clearInterval(main);
        // ロード完了後の処理
        alert('情報のまとめが完了しました！');
        // 必要に応じて元のコンテンツを再表示する
        progressContainer.style.display = 'none';
        heroContent.style.display = 'block';
      } else {
        width++;
        progressBar.style.width = width + "%";
        progressText.innerHTML = width + "%";
      }
    }
  });
});