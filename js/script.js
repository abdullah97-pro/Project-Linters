const picture = document.getElementById('picture');
const title = document.getElementById('title');
const content = document.getElementById('content');

const data = {
  pic: 'https://th.bing.com/th?id=ORMS.f5c415b7998699eccd31e4a68d0e87dc&pid=Wdp&w=268&h=140&qlt=90&c=1&rs=1&dpr=1.25&p=0',
  title: 'USA President',
  content: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Omnis consequatur eligendi repellat nihil neque quae facere, eum dolor saepe, molestias corrupti quidem numquam nesciunt non nulla, magni sed illo blanditiis.',
};

picture.src = data.pic;
title.textContent = data.title;
content.textContent = data.content;
