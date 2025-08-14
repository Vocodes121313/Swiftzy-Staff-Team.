document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // إزالة active من جميع التابس
      tabs.forEach(t => t.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      // تفعيل التاب الحالي والمحتوى المناسب
      tab.classList.add('active');
      const panelId = 'tab-' + tab.dataset.tab;
      const panel = document.getElementById(panelId);
      if (panel) panel.classList.add('active');
    });
  });

  // تفعيل أول تاب افتراضياً
  const firstTab = tabs[0];
  if(firstTab) firstTab.click();
});

document.getElementById('login-btn').addEventListener('click', () => {
  const clientId = '1405327967332204644';
  const redirectUri = encodeURIComponent('');
  const scope = encodeURIComponent('identify guilds');
  const discordAuthUrl = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}`;
  
  window.location.href = discordAuthUrl;
});

