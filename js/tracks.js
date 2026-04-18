const mapContainer = document.getElementById("map-container");
const trackInfoSection = document.getElementById("track-info");
const trackCountryTitle = document.getElementById("track-country");
const trackList = document.getElementById("track-list");

// 模拟多个赛道国家图钉坐标（相对地图图片）
const pins = [
  { country: "英国", top: "18%", left: "47%" },
  { country: "意大利", top: "24.5%", left: "50.5%" },
  { country: "摩纳哥", top: "25.5%", left: "48.2%" },
  { country: "日本", top: "28%", left: "83%" },
  { country: "中国", top: "28%", left: "74%" },
  { country: "美国", top: "25%", left: "21.5%" },
  { country: "巴西", top: "57%", left: "33%" },
  { country: "阿联酋", top: "34%", left: "63.5%" },
  { country: "西班牙", top: "23.5%", left: "44%" },
  { country: "加拿大", top: "16.5%", left: "24.5%" }
];

// 添加图钉到地图上
pins.forEach(pin => {
  const dot = document.createElement("div");
  dot.className = "map-pin";
  dot.style.top = pin.top;
  dot.style.left = pin.left;
  dot.title = pin.country;

  dot.addEventListener("click", () => showTracks(pin.country));

  mapContainer.appendChild(dot);
});

// 加载赛道数据并展示某国家的赛道列表
function showTracks(country) {
  fetch("data/tracks.json")
    .then(res => res.json())
    .then(data => {
      const trackData = data.find(d => d.country === country);
      if (!trackData) return;

      // 设置标题
      trackCountryTitle.textContent = `${country} 赛道`;
      // 清空旧内容
      trackList.innerHTML = "";

      // 遍历赛道
      trackData.tracks.forEach(track => {
        const item = document.createElement("div");
        item.className = "track-card";
        item.innerHTML = `
         <img src="${track.image}" alt="${track.name}">
  <div class="track-info-text">
    <h3>${track.name} (${track.englishName})</h3>
    <p><strong>位置：</strong>${track.location}</p>
    <p><strong>长度：</strong>${track.length}</p>
    <p><strong>圈数：</strong>${track.laps}</p>
    <p><strong>首次举办：</strong>${track.firstHeld}</p>
    <p>${track.bio}</p>
  </div>
`;
        trackList.appendChild(item);
      });

      // 显示赛道详情区域
      trackInfoSection.style.display = "block";
      trackInfoSection.scrollIntoView({ behavior: "smooth" });
    });
}
