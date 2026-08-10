(() => {
  if (typeof supabase === 'undefined') return;

  supabase.auth.getUser().then(({ data: { user } }) => {
    if (!user) {
      const next = encodeURIComponent(window.location.pathname.split('/').pop() || 'index.html');
      window.location.href = `login.html?next=${next}`;
    }
  });
})();
