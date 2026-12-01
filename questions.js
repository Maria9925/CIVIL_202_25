/* CIVIL202 · Module 1 / Lecture 2 · Q1–Q13
   Uses the original Jupyter Book HTML for questions, hints,
   answers, videos and worked solutions.
   Load AFTER progress.js. The first two attempts are saved;
   further practice remains unlimited and is not saved.
   Learning Score is never displayed.
*/
(async () => {
  'use strict';
  const URL = 'https://kaflloebqtgwstcpnywa.supabase.co';
  const KEY = 'sb_publishable_fx7AOQeXAmJavxqUZt4FOQ_i_SobgIP';
  if (!location.pathname.endsWith('/Module1FluidProperties_SolV2.html')) return;

  const QUESTIONS = [
    { number:1, id:'m1_l2_q01', fields:[
      ['Specific weight (N/m³)', 9.81/0.70, 0.05] ] },
    { number:2, id:'m1_l2_q02', fields:[
      ['Weight (kN)', 11.772, 0.05],
      ['Mass density (kg/m³)', 1200/0.952, 2],
      ['Specific weight (kN/m³)', (1200/0.952)*9.81/1000, 0.05],
      ['Specific gravity', (1200/0.952)/1000, 0.02] ] },
    { number:3, id:'m1_l2_q03', fields:[
      ['Weight (N)', 2600*9.81*0.00015, 0.05] ] },
    { number:4, id:'m1_l2_q04', fields:[
      ['Density (kg/m³)', 16/9.81, 0.03],
      ['Specific volume (m³/kg)', 9.81/16, 0.02],
      ['Specific gravity relative to air', 16/12, 0.02] ] },
    { number:5, id:'m1_l2_q05', fields:[
      ['Mass density (kg/m³)', 900, 2],
      ['Weight (N)', 900*9.81*0.003, 0.15],
      ['Specific volume (m³/kg)', 1/900, 0.00002] ] },
    { number:6, id:'m1_l2_q06', fields:[
      ['Mass density (kg/m³)', 1200, 2],
      ['Specific weight (N/m³)', 11772, 30],
      ['Volumetric flow rate (m³/s)', 2000/(1200*6*3600), 0.000001] ] },
    { number:7, id:'m1_l2_q07', fields:[
      ['Specific weight (N/m³)', 340000/(287*(50+273.15))*9.81, 0.3],
      ['Density (kg/m³)', 340000/(287*(50+273.15)), 0.05],
      ['Specific volume (m³/kg)', (287*(50+273.15))/340000, 0.015] ] },
    { number:8, id:'m1_l2_q08', fields:[
      ['Specific weight (N/m³)', 300000/(287*(15+273.15))*9.81, 0.3],
      ['Density (kg/m³)', 300000/(287*(15+273.15)), 0.05],
      ['Specific volume (m³/kg)', (287*(15+273.15))/300000, 0.015] ] },
    { number:9, id:'m1_l2_q09', fields:[
      ['(a) Specific weight (N/m³)', 50000/(260*(20+273.15))*9.81, 0.08],
      ['(a) Density (kg/m³)', 50000/(260*(20+273.15)), 0.015],
      ['(a) Specific volume (m³/kg)', (260*(20+273.15))/50000, 0.03],
      ['(b) Pressure at 0°C (kPa)', 50*(273.15/(20+273.15)), 0.3] ] },
    { number:10, id:'m1_l2_q10', fields:[
      ['(a) Vapour specific weight (N/m³)', 3500/(462*(30+273.15))*9.81, 0.02],
      ['(b) Dry-air partial pressure (kPa)', 98.5, 0.2],
      ['(b) Dry-air specific weight (N/m³)', 98500/(287*(30+273.15))*9.81, 0.12],
      ['(c) Total atmospheric specific weight (N/m³)',
        (3500/(462*(30+273.15))+98500/(287*(30+273.15)))*9.81, 0.12] ] },
    { number:11, id:'m1_l2_q11', fields:[
      ['Required pressure (MPa)', 64.2, 0.5] ] },
    { number:12, id:'m1_l2_q12', fields:[
      ['Volume reduction (%)', 100/26200*100, 0.03] ] },
    { number:13, id:'m1_l2_q13', fields:[
      ['Final column length (mm)',
        500*(1-(2000/(Math.PI*(0.015**2)/4))/2.21e9), 1] ] }
  ];

  if (!window.supabase) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    try {
      await new Promise((resolve,reject) => {
        script.onload = resolve; script.onerror = reject;
        document.head.append(script);
      });
    } catch (error) { console.error('CIVIL202: Supabase unavailable',error); return; }
  }
  const db = window.supabase.createClient(URL, KEY);
  const { data:{user}, error:authError } = await db.auth.getUser();
  const lecture = document.getElementById(
    'problems-for-lecture-2-basic-fluid-properties-ideal-gas-law-compressibility-of-liquids-and-surface-tension'
  );
  if (!lecture) { console.error('CIVIL202: Lecture 2 not found'); return; }

  // Keep styles separate from Jupyter Book's original CSS.
  const stylesheet = document.createElement('style');
  stylesheet.textContent = `
    .civil-question-card { background:#fcfcfc; border:1px solid #dfe2e5;
      border-radius:18px; padding:20px; margin:18px 0; color:#293241; }
    .civil-card-header { display:flex; gap:12px; justify-content:space-between;
      align-items:center; margin-bottom:12px; }
    .civil-card-header h4 { margin:0!important; font-size:21px; }
    .civil-status { display:inline-block; background:#f0f1f2; color:#58616b;
      border-radius:30px; padding:5px 12px; font:600 12px system-ui,sans-serif;
      white-space:nowrap; }
    .civil-statement { line-height:1.65; margin-bottom:12px; }
    .civil-statement > p { margin:8px 0 12px; }
    .civil-help-actions { display:flex; flex-wrap:wrap; gap:8px; margin:14px 0; }
    .civil-btn { border:1px solid #d5d9dc!important; border-radius:28px!important;
      padding:9px 15px!important; background:#fff!important; color:#505a63!important;
      cursor:pointer; font-weight:600; font-size:14px; }
    .civil-btn:hover:not(:disabled) { background:#edf1f2!important; border-color:#aeb9bf!important; }
    .civil-btn:disabled { opacity:.55; cursor:not-allowed; }
    .civil-answer-row { display:flex; align-items:flex-end; flex-wrap:wrap; gap:10px; margin:12px 0; }
    .civil-fields { display:flex; gap:10px; flex-wrap:wrap; flex:1 1 350px; }
    .civil-fields label { display:flex; flex-direction:column; flex:1 1 170px;
      min-width:160px; gap:5px; color:#505a63; font-size:14px; font-weight:600; }
    .civil-fields input { width:100%; border:1px solid #d5d9dc; border-radius:28px;
      padding:11px 15px; background:#fff; color:#25313a; font-size:15px; }
    .civil-check-button { border:1px solid #607783!important; border-radius:28px!important;
      background:#607783!important; color:white!important; padding:12px 18px!important;
      cursor:pointer; font-weight:600; }
    .civil-check-button:hover:not(:disabled) { background:#405762!important; }
    .civil-check-button:disabled { opacity:.55; cursor:not-allowed; }
    .civil-feedback:not(:empty) { padding:12px 16px; border-radius:9px;
      border:1px solid #d7e0e9; background:#f0f4f8; color:#485a72;
      font-weight:600; margin:12px 0; }
    .civil-feedback.is-correct { background:#edf7f2; border-color:#cde5d6; color:#285f45; }
    .civil-feedback.is-incorrect { background:#fff8ea; border-color:#eaddbd; color:#775522; }
    .civil-panel { padding:16px; margin:12px 0; border-radius:9px;
      background:#f5f8f7; border:1px solid #d7dfdd; }
    .civil-panel > strong { display:block; margin-bottom:12px; }
    .civil-option-list { display:flex; flex-direction:column; gap:8px; }
    .civil-option-list .civil-btn { width:100%; text-align:left; border-radius:9px!important; }
    .civil-radio-row { display:flex; gap:10px; align-items:center; padding:7px 0; cursor:pointer; }
    .civil-radio-row input { width:auto!important; margin:0!important; accent-color:#247c67; }
    .civil-review { margin-top:14px; }
    .civil-review > p { font-weight:600; }
    .civil-review details { margin-bottom:12px; }
    .civil-review .cell { margin:10px 0; }
    @media(max-width:600px) {
      .civil-question-card { padding:15px; }
      .civil-answer-row { flex-direction:column; align-items:stretch; }
      .civil-fields { flex-basis:auto; }
      .civil-check-button { width:100%; }
    }
  `;
  document.head.append(stylesheet);

  function button(label, callback, className='civil-btn') {
    const el=document.createElement('button');
    el.type='button'; el.className=className; el.textContent=label;
    el.addEventListener('click',callback); return el;
  }
  function show(el) {
    el.hidden=false; el.style.removeProperty('display');
    if(el.matches('details')) el.open=true;
  }
  function hide(el) {
    if(el.matches('details')) el.open=false;
    el.style.display='none';
  }
  function headingNumber(h) {
    return Number(h.textContent.match(/^Question\s+(\d+)\b/i)?.[1]);
  }
  const allSections=[...lecture.querySelectorAll('section')];
  for (const config of QUESTIONS) {
    // Restrict to Lecture 2, not a matching Q1 in another lecture.
    const section=allSections.find(s => {
      const h=[...s.children].find(el=>el.tagName==='H4');
      return h && headingNumber(h)===config.number;
    });
    if (!section) { console.warn('CIVIL202: missing Lecture 2 Q'+config.number); continue; }
    const heading=[...section.children].find(el=>el.tagName==='H4');
    const children=[...section.children];
    const answer=children.find(el=>el.tagName==='DETAILS' &&
      el.querySelector('summary')?.textContent.trim().toLowerCase().startsWith('answer'));
    const hints=children.filter(el=>el.tagName==='DETAILS' &&
      el.querySelector('summary')?.textContent.trim().toLowerCase().startsWith('hint'));
    if (!answer || !hints.length) {
      console.warn('CIVIL202: missing answer/hint Q'+config.number); continue;
    }

    // Videos are inside Hint dropdowns; use separate buttons and hide the old links.
    const videoLinks=hints.flatMap(h=>[...h.querySelectorAll('a[href]')]
      .filter(a=>/panopto|youtu\.be|youtube|vimeo/i.test(a.href)));
    const videoUrls=[...new Set(videoLinks.map(a=>a.href))];
    videoLinks.forEach(a => {
      if(a.parentElement?.tagName==='P' && a.parentElement.textContent.trim()===a.textContent.trim()) {
        a.parentElement.style.display='none';
      }
    });

    // Collect ALL solution blocks, including explanations wrapped in <details>.
    // Q9 and Q10 have multiple solution sections.
    const solutionElements=[];
    children.forEach((el,index)=>{
      if(el.tagName==='P' && el.textContent.trim().toLowerCase()==='solution') {
        solutionElements.push(el);
        let next=children[index+1];
        while(next && (next.tagName==='DETAILS' ||
          next.classList?.contains('cell'))) {
          solutionElements.push(next);
          next=children[children.indexOf(next)+1];
        }
      }
    });
    // Keep the part labels with their solutions for Q9 and Q10.
    children.forEach(el => {
      if(el.tagName==='P' && /^Question\s+\d+\s*\([a-z]\)/i.test(el.textContent.trim())) {
        solutionElements.push(el);
      }
    });
    const uniqueSolutions=children.filter(el=>solutionElements.includes(el));
    if (!uniqueSolutions.length) console.warn('CIVIL202: solution not found Q'+config.number);
    hide(answer); hints.forEach(hide); uniqueSolutions.forEach(hide);

    const box=document.createElement('div'); box.className='civil-question-card';
    const header=document.createElement('div'); header.className='civil-card-header';
    const status=document.createElement('span'); status.className='civil-status';
    status.textContent='Not started'; header.append(heading,status); box.append(header);

    // Preserve every part of the original question, including figures and subparts.
    const statement=document.createElement('div'); statement.className='civil-statement';
    const firstAnswerIndex=children.indexOf(answer);
    for(const node of children.slice(0,firstAnswerIndex)) {
      if(node===heading || node.tagName==='HR') continue;
      if(node.tagName==='P' || node.tagName==='FIGURE' || node.tagName==='DIV' ||
         node.tagName==='UL' || node.tagName==='OL') statement.append(node);
    }
    box.append(statement);

    const help=document.createElement('div'); help.className='civil-help-actions'; box.append(help);
    const hintContent=document.createElement('div');
    hints.forEach(el=>hintContent.append(el));
    box.append(hintContent);
    const row=document.createElement('div'); row.className='civil-answer-row';
    const fields=document.createElement('div'); fields.className='civil-fields';
    const inputs=config.fields.map(([label])=>{
      const wrapper=document.createElement('label');
      const name=document.createElement('span'); name.textContent=label;
      const input=document.createElement('input'); input.type='number'; input.step='any';
      input.placeholder='Your answer'; input.setAttribute('aria-label',label);
      wrapper.append(name,input); fields.append(wrapper); return input;
    });
    const check=button('Check answer',checkAnswer,'civil-check-button');
    row.append(fields,check); box.append(row);
    const feedback=document.createElement('p'); feedback.className='civil-feedback';
    feedback.setAttribute('role','status'); feedback.setAttribute('aria-live','polite');
    const choices=document.createElement('div');
    const reviewActions=document.createElement('div');
    const answerContent=document.createElement('div');answerContent.append(answer);
    const review=document.createElement('div'); review.className='civil-review';
    uniqueSolutions.forEach(el=>review.append(el));
    box.append(feedback,choices,reviewActions,answerContent,review);
    section.insertBefore(box,section.firstChild);

    if(authError || !user) {
      feedback.textContent='Please sign in from the CIVIL202 home page, then reload this module.';
      inputs.forEach(i=>i.disabled=true);check.disabled=true;continue;
    }
    const {data,error}=await db.from('question_events')
      .select('event_type,attempt_number,answer_value,is_correct,decision_after_error,difficulty_reason,created_at')
      .eq('user_id',user.id).eq('question_id',config.id)
      .order('created_at',{ascending:true});
    if(error) { feedback.textContent='Could not load question activity: '+error.message;
      inputs.forEach(i=>i.disabled=true);check.disabled=true;continue; }
    const events=data||[];
    let busy=false, practiceResult=null;
    const attempts=()=>events.filter(e=>e.event_type==='attempt');
    const lastAttempt=()=>attempts().at(-1);
    const lastIndex=()=>events.map(e=>e.event_type).lastIndexOf('attempt');
    const afterLast=()=>events.slice(lastIndex()+1);
    const hasEvent=type=>events.some(e=>e.event_type===type);
    const decision=()=>afterLast().find(e=>e.event_type==='error_decision')?.decision_after_error;
    const reason=()=>afterLast().find(e=>e.event_type==='difficulty_reported')?.difficulty_reason;

    async function save(evt) {
      if(busy) return false;
      busy=true; check.disabled=true;
      try {
        const {data:inserted,error:writeError}=await db.from('question_events')
          .insert({...evt,user_id:user.id,question_id:config.id})
          .select('event_type,attempt_number,answer_value,is_correct,decision_after_error,difficulty_reason,created_at')
          .single();
        if(writeError) throw writeError;
        events.push(inserted);return true;
      } catch(e) { feedback.textContent='Could not save: '+e.message;return false; }
      finally {busy=false;check.disabled=false;}
    }
    function notify() { window.dispatchEvent(new Event('civil202-progress-updated')); }
    function revealAnswer() { show(answer); }
    function revealSolution() { uniqueSolutions.forEach(show); }
    async function showHint() {
      // Register first view, not repeatedly each time a student clicks.
      if(!hasEvent('hint_viewed') && !(await save({event_type:'hint_viewed'}))) return;
      hints.forEach(show);render();
    }
    async function openVideo(url) {
      // Open on direct click; store the event, not video watch time.
      const tab=window.open('about:blank','_blank');
      if(!tab) { feedback.textContent='Please allow pop-ups to open the video.'; return; }
      tab.opener=null;
      if(!(await save({event_type:'video_opened'}))) {tab.close();return;}
      tab.location.replace(url);render();
    }
    async function showAnswer() {
      if(!hasEvent('answer_viewed') && !(await save({event_type:'answer_viewed'}))) return;
      revealAnswer();render();
    }
    async function showSolution() {
      // On a wrong answer, collect difficulty feedback before revealing solution.
      const last=lastAttempt();
      if(last && !last.is_correct && !reason()) {
        if(decision()!=='show_solution') {
          if(!(await save({event_type:'error_decision',decision_after_error:'show_solution'}))) return;
        }
        render();return;
      }
      if(!hasEvent('solution_viewed') && !(await save({event_type:'solution_viewed'}))) return;
      revealSolution();notify();render();
    }
    async function choose(value) {
      if(busy) return;
      if(!(await save({event_type:'error_decision',decision_after_error:value}))) return;
      if(value==='show_answer') {await showAnswer();}
      // For show_solution, do NOT reveal it until feedback has been saved.
      render();
    }
    function difficultyPanel() {
      const panel=document.createElement('div');panel.className='civil-panel';
      const title=document.createElement('strong');title.textContent='What was your main difficulty?';
      const instruction=document.createElement('p');
      instruction.textContent='Please submit your feedback to view the worked solution.';
      panel.append(title,instruction);
      const options=[
        ['no_idea','I had no idea how to start'],
        ['wrong_approach','I followed the wrong approach'],
        ['calculation_error','I made a calculation error']
      ];
      let selected='';
      const submit=button('Submit feedback',async()=>{
        if(!selected) return;
        submit.disabled=true;
        const saved=await save({event_type:'difficulty_reported',difficulty_reason:selected});
        if(saved) {await showSolution();} else {submit.disabled=false;}
      });
      submit.disabled=true;
      for(const [value,label] of options) {
        const item=document.createElement('label');item.className='civil-radio-row';
        const radio=document.createElement('input');radio.type='radio';
        radio.name='difficulty_'+config.id;radio.value=value;
        radio.addEventListener('change',()=>{selected=value;submit.disabled=false;});
        const span=document.createElement('span');span.textContent=label;
        item.append(radio,span);panel.append(item);
      }
      panel.append(submit);return panel;
    }
    function actionPanel() {
      const panel=document.createElement('div');panel.className='civil-panel';
      const title=document.createElement('strong');
      title.textContent='✕ Not quite! What would you like to do next?';
      const opts=document.createElement('div');opts.className='civil-option-list';
      opts.append(
        button('I have no idea — show me the solution',()=>choose('show_solution')),
        button('Let me try again',()=>choose('try_again')),
        button('Show correct answer',()=>choose('show_answer'))
      );
      panel.append(title,opts);return panel;
    }
    function setStatus(label,bg,fg) {
      status.textContent=label;
      status.style.backgroundColor=bg;status.style.color=fg;
    }
    function setFeedback(text,kind='') {
      feedback.textContent=text;
      feedback.classList.remove('is-correct','is-incorrect');
      if(kind)feedback.classList.add(kind);
    }
    function render() {
      choices.replaceChildren();reviewActions.replaceChildren();help.replaceChildren();
      help.append(button('Show hint',showHint));
      videoUrls.forEach((url,i)=>help.append(button(
        videoUrls.length===1?'Show video':`Show video (${String.fromCharCode(97+i)})`,
        ()=>openVideo(url)
      )));
      if(hasEvent('hint_viewed'))hints.forEach(show);
      if(hasEvent('answer_viewed'))revealAnswer();
      // Prevent showing a solution before a pending difficulty report is submitted.
      const count=attempts().length;
      const last=lastAttempt();
      const needsDecision=count===1&&!last.is_correct&&!decision();
      const needsReason=decision()==='show_solution'&&!reason();
      if(hasEvent('solution_viewed')&&!needsReason)revealSolution();
      const blocked=busy||needsDecision||needsReason;
      check.disabled=blocked;inputs.forEach(i=>i.disabled=blocked);
      check.textContent='Check answer';
      if(practiceResult!==null) {
        setStatus('Practising','#e8eff8','#4b6485');
        setFeedback(practiceResult?'✓ Correct! Well done.':'✕ Not quite! Give it another try.',
          practiceResult?'is-correct':'is-incorrect');
      } else if(count===0) {
        setStatus('Not started','#f0f1f2','#58616b');setFeedback('');
      } else if(last.is_correct) {
        setStatus('✓ Correct','#dff3e8','#276749');
        setFeedback('✓ Correct! Well done.','is-correct');
      } else if(count>=2) {
        setStatus('Practising','#e8eff8','#4b6485');
        setFeedback('You can keep practising as many times as you like.');
      } else {
        setStatus('Try again','#fff2d9','#986719');
        setFeedback('');
      }
      if(needsDecision) {
        setFeedback('');choices.append(actionPanel());
      } else if(needsReason) {
        setFeedback('');choices.append(difficultyPanel());
      } else if(last && (last.is_correct || count>=2)) {
        reviewActions.append(button('Show correct answer',showAnswer));
        reviewActions.append(button('Show solution',showSolution));
      }
    }
    async function checkAnswer() {
      if(busy||check.disabled) return;
      const values=inputs.map(i=>i.value.trim());
      if(values.some(v=>!v||!Number.isFinite(Number(v)))) {
        setFeedback('Please enter all numeric answers.','is-incorrect');return;
      }
      const correct=values.every((value,index)=>
        Math.abs(Number(value)-config.fields[index][1])<=config.fields[index][2]
      );
      if(attempts().length<2) {
        const saved=await save({
          event_type:'attempt',attempt_number:attempts().length+1,
          answer_value:JSON.stringify(values),is_correct:correct,
          is_scored_attempt:true,
          help_before_attempt:hasEvent('hint_viewed')||hasEvent('video_opened')
        });
        if(!saved){render();return;}
        inputs.forEach(i=>i.value='');notify();render();
      } else {
        // Later attempts are available to students but not stored as scored attempts.
        practiceResult=correct;
        render();
      }
    }
    render();
  }
})();
