
fetch('data/drivers.json')
  .then(response => response.json())
  .then(drivers => {
    const container = document.getElementById('driver-container');

    drivers.forEach(driver => {
      const card = document.createElement('div');
      card.className = 'card';

      card.innerHTML = `
        <img src="${driver.image}" alt="${driver.name}">
        <h3>${driver.name}</h3>
        <p>国籍：${driver.nationality}</p>
        <p>车队：${driver.team}</p>
        <div class="details-button">查看详情</div>
      `;

      // 添加点击事件：打开模态框
      card.addEventListener('click', () => {
        document.getElementById('modal-img').src = driver.image;
document.getElementById('modal-name').textContent = driver.name;
document.getElementById('modal-number').textContent = `车手号码：${driver.number}`;
document.getElementById('modal-birthdate').textContent = `出生日期：${driver.birthdate}`;
document.getElementById('modal-debut').textContent = `首秀年份：${driver.debut}`;
document.getElementById('modal-wins').textContent = `分站冠军：${driver.wins}`;
document.getElementById('modal-podiums').textContent = `领奖台次数：${driver.podiums}`;
document.getElementById('modal-team').textContent = `所属车队：${driver.team}`;
document.getElementById('modal-nationality').textContent = `国籍：${driver.nationality}`;
document.getElementById('modal-bio').textContent = driver.bio;


        document.getElementById('modal').style.display = 'flex';
      });

      container.appendChild(card);
    });

    // 关闭按钮功能
    document.querySelector('.close-btn').addEventListener('click', () => {
      document.getElementById('modal').style.display = 'none';
    });

    // 点击背景关闭模态框
    document.getElementById('modal').addEventListener('click', e => {
      if (e.target.id === 'modal') {
        document.getElementById('modal').style.display = 'none';
      }
    });
  })
  .catch(error => console.error('加载车手数据失败:', error));
