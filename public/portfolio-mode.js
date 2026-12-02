(() => {
  const root=document.documentElement;
  const themes=[
    {id:'punk',label:'STELLAR',appearance:'dark',copyStyle:'pink',navigation:'header',skipEntrance:false},
    {id:'institutional',label:'INSTITUTIONAL',appearance:'light',navigation:'sidebar',skipEntrance:true}
  ];
  const find=id=>themes.find(theme=>theme.id===id);
  const buttons=[...document.querySelectorAll('[data-portfolio-mode-toggle]')];
  const params=new URLSearchParams(location.search);
  const requested=params.get('theme');
  let saved=null;
  try {saved=localStorage.getItem('portfolio-mode')} catch {}
  const initial=find(requested)||find(saved)||themes[0];
  const apply=(theme,persist=true)=>{
    const mode=theme.id;
    root.dataset.navigation=theme.navigation;
    root.dataset.portfolioMode=mode;
    root.dataset.theme=theme.appearance;
    document.querySelectorAll('[data-theme-toggle]').forEach(button=>{button.textContent=theme.appearance==='light'?'Light':'Dark';button.disabled=true;button.setAttribute('aria-label','Appearance follows portfolio mode');});
    if(theme.copyStyle){
      root.dataset.copyStyle=theme.copyStyle;
      try{localStorage.setItem('portfolio-copy-style',theme.copyStyle)}catch{}
      const copyButton=document.querySelector('[data-copy-toggle]');
      if(copyButton){copyButton.textContent=root.dataset.language==='it'?'Rosa':'Pink';copyButton.setAttribute('aria-pressed','true');}
    }
    buttons.forEach(button=>{const next=themes[(themes.indexOf(theme)+1)%themes.length];button.textContent=next.label;button.removeAttribute('aria-pressed');button.setAttribute('aria-label','Switch portfolio theme to '+next.label);});
    if(theme.skipEntrance){
      document.querySelector('[data-entry-gate]')?.remove();
      document.querySelector('[data-project-loader]')?.remove();
      if(document.body.style.overflow==='hidden')document.body.style.overflow='';
    }
    if(persist){try{localStorage.setItem('portfolio-mode',mode)}catch{}}
    window.dispatchEvent(new CustomEvent('portfolio-mode-change',{detail:{mode}}));
  };
  apply(initial,false);
  buttons.forEach(button=>button.addEventListener('click',()=>apply(themes[(themes.indexOf(find(root.dataset.portfolioMode))+1)%themes.length])));
})();
