(() => {
  const words = ['amk','amina','orospu','siktir','yarrak','pic','piç','ibne','fuck','shit','bitch','asshole','cunt','bastard'];
  window.cleanPlayerName = (value) => {
    const name = String(value || '').normalize('NFKC').replace(/[<>&"']/g, '').trim().slice(0, 24);
    const normalized = name.toLocaleLowerCase('tr-TR').replace(/[0-9._-]/g, ' ');
    const blocked = words.some(word => normalized.includes(word));
    return { name, blocked };
  };
})();
