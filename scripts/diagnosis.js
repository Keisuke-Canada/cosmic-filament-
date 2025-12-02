document.getElementById('diagnosisForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const age = document.getElementById('age').value;
    const family = document.getElementById('family').value;
    const status = document.getElementById('status').value;
    const goal = document.getElementById('goal').value;

    let title = "";
    let desc = "";
    let actions = [];

    // Simple Logic Tree
    if (status === 'business' || status === 'freelance') {
        title = "日本×カナダ二拠点 外貨化ルート";
        desc = "経営者・事業主としての強みを活かし、日本での収益を維持しながらカナダ法人を設立する「二拠点生活」が最適です。";
        actions = [
            "カナダ法人設立の要件確認",
            "C11/ICTビザの可能性診断",
            "日本側ビジネスの遠隔化設計"
        ];
    } else if (goal === 'education' || family === 'kids' || family === 'kids_teens') {
        title = "教育移住実行パッケージ";
        desc = "お子様の教育を最優先に、親御様の就学または就労を通じて、家族全員での移住を目指すルートが推奨されます。";
        actions = [
            "学区・学校選びの戦略策定",
            "親のビザ戦略（修士/SOWP）の検討",
            "3年間の家計シミュレーション"
        ];
    } else {
        title = "移住後100日 Executionルート";
        desc = "まずは確実な生活基盤の立ち上げを最優先し、現地でのキャリア構築または永住権取得を目指す堅実なルートです。";
        actions = [
            "現地就労マーケットの調査",
            "Express Entryのスコア試算",
            "生活立ち上げコストの算出"
        ];
    }

    // Display Result
    const resultBox = document.getElementById('resultBox');
    const resultTitle = document.getElementById('resultTitle');
    const resultDesc = document.getElementById('resultDesc');
    const resultActions = document.getElementById('resultActions');

    resultTitle.textContent = title;
    resultDesc.textContent = desc;

    resultActions.innerHTML = "";
    actions.forEach(action => {
        const li = document.createElement('li');
        li.textContent = action;
        resultActions.appendChild(li);
    });

    // Hide form, show result (or just show result below)
    resultBox.style.display = 'block';
    resultBox.scrollIntoView({ behavior: 'smooth' });
});
