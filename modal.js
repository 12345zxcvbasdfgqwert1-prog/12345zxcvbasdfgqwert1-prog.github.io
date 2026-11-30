const projects = {
  project1: { title: '전기절약 · 포스터 디자인', image: 'img/p1.jpg', tools: 'Photoshop · Illustrator', overview: '제 19회 에너지날의 맞이하여 나만의 그래픽 스타일로 리디자인한 작품입니다.' },
  project2: { title: '선크림 · 카드뉴스', image: 'img/p2.jpg', tools: 'Photoshop · Illustrator · Figma', overview: '팀원들과 함께 자영업자 선크림의 중요성을 분석하여 가독성 높은 비주얼로 풀어낸 카드뉴스 팀 프로젝트입니다.' },
  project3: { title: '다담바다담 · 상세페이지', image: 'img/p3.jpg', tools: 'Photoshop · Illustrator · Figma', overview: '실제 기업 공모전 과제를 기반으로 진행한 프로젝트로 의뢰받은 내용을 바탕으로 작업한 작품입니다.' },
  project4: { title: '고기남자 · 유튜브 프로필 배너', image: 'img/p4.jpg', tools: 'Photoshop · Illustrator · Figma', overview: '유튜버 고기남자님의 채널을 리디자인한 작품입니다.' },
  project5: { title: '한국문화 · 모션그레픽', image: 'img/p5.jpg', tools: 'Premiere pro', overview: '한국의 문화를 알리고 싶어 만든 모션그래픽입니다',video: 'https://youtube.com/shorts/9jdFBO3nPkY' },
  project6: { title: '치즌크래커· 모션그래픽', image: 'img/p6.jpg', tools: 'Premiere pro', overview: '교수님의 프롬프트를 내용을 기반으로 작업한 모션그래픽입니다 ', video: 'https://www.youtube.com/shorts/d6EBkTlP2Jo' },
  project7: { title: '라보에이치 · 웹사이트 디자인', image: 'img/p7.jpg', website: 'https://12345zxcvbasdfgqwert1-prog.github.io/rabvoh/', pdf: 'ui.pdf', tools: 'Figma · HTML/CSS', overview: '라보에이치 웹사이트를 모티브로 삼아 기존 UI/UX의 아쉬운 점을 분석하고, 더 편리하도록 직관적으로 재구성한 웹 디자인 프로젝트입니다.' },
  project8: { title: '여행추천 앱 · UI/UX 앱 디자인', image: 'img/p8.jpg', pdf: 'app.pdf', tools: 'Figma', overview: '기존 여행 앱들의 정보 과다 문제를 개선하기 위해 사용자 맞춤형 필터링을 도입하여 쉽고 빠르게 탐색할 수 있도록 설계한 UX/UI 앱 디자인입니다.' },
}

// 일반 영상, 공유 주소, 숏츠 주소에서 영상 ID를 찾습니다.
function getYoutubeId(address) {
  const match = address.match(/(?:youtu\.be\/|youtube\.com\/(?:shorts\/|embed\/|watch\?(?:[^#]*&)?v=))([a-zA-Z0-9_-]{11})(?=[?&#/]|$)/);
  return match ? match[1] : '';
}

function openModal(projectId) {
  const project = projects[projectId];
  if (!project) return;
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');
  modal.querySelectorAll('video').forEach(video => video.pause());
  modalBody.innerHTML = `
    <div class="project-intro">
      <p class="project-note">FICTIONAL PROJECT · 가상 프로젝트</p>
      <h2>${project.title}</h2>
      ${project.pdf ? `<div class="project-actions">
        <a class="btn" href="${project.pdf}" target="_blank" rel="noopener noreferrer">${project.title} PDF 열기</a>
      </div>` : ''}
      <p>${project.overview}</p>
      <p class="project-tools">제작 도구: ${project.tools}</p>
      ${projectId === 'project7' ? `<div class="project-actions">
        ${project.website ? `<a class="btn" href="${project.website}" target="_blank" rel="noopener noreferrer">웹사이트 보기</a>` : '<button type="button" class="btn" disabled>웹사이트 보기 · 주소 연결 예정</button>'}
      </div>` : ''}
      ${project.video ? `<div class="project-actions" aria-label="프로젝트 보기 선택">
        <button type="button" class="btn" id="detail-view-button" aria-pressed="true" onclick="showProjectView('detail')">상세페이지 보기</button>
        <button type="button" class="btn" id="video-view-button" aria-pressed="false" onclick="showProjectView('video')">영상 보기</button>
      </div>` : ''}
    </div>
    <div id="project-detail-view">
      <img src="${project.image}" alt="${project.title} 가상 프로젝트 상세 디자인" class="project-detail-image">
    </div>
    ${project.video ? `<div id="project-video-view" class="video-modal-container" hidden>
      <h3>${project.title} · 영상 보기</h3>
      <iframe data-src="https://www.youtube.com/embed/${getYoutubeId(project.video)}" title="${project.title} 영상" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      <a class="btn" href="${project.video}" target="_blank" rel="noopener noreferrer">유튜브에서 영상 보기</a>
    </div>` : ''}
    <div class="modal-btn-wrap"><button class="modal-close-btn" onclick="closeModal()">닫기</button></div>
  `;
  modal.classList.add('active');
  modal.querySelector('.modal-content').scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

function showProjectView(view) {
  const detail = document.getElementById('project-detail-view');
  const video = document.getElementById('project-video-view');
  if (!detail || !video) return;
  const showVideo = view === 'video';
  detail.hidden = showVideo;
  video.hidden = !showVideo;
  document.getElementById('detail-view-button').setAttribute('aria-pressed', String(!showVideo));
  document.getElementById('video-view-button').setAttribute('aria-pressed', String(showVideo));
  const youtube = video.querySelector('iframe');
  if (showVideo) {
    if (!youtube.getAttribute('src')) youtube.src = youtube.dataset.src;
  } else {
    youtube.removeAttribute('src');
  }
}
function closeModal() {
  const modal = document.getElementById('modal');
  modal.querySelectorAll('video').forEach(video => video.pause());
  modal.classList.remove('active');
  modal.querySelectorAll('iframe').forEach(frame => frame.removeAttribute('src'));
  document.body.style.overflow = 'auto';
}

function closeModalOnOutside(event) {
  if (event.target.id === 'modal') {
    closeModal();
  }
}

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeModal();
  }
});

const backToTopBtn = document.getElementById("backToTop");
window.onscroll = function () {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
};

backToTopBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
