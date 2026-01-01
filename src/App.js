import './style.css';
import { useState } from 'react';

const faqs = [
  {
    title: 'Where are these chairs assembled?',
    text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium, quaerat temporibus quas dolore provident nisi ut aliquid ratione beatae sequi aspernatur veniam repellendus.',
  },
  {
    title: 'How long do I have to return my chair?',
    text: 'Pariatur recusandae dignissimos fuga voluptas unde optio nesciunt commodi beatae, explicabo natus.',
  },
  {
    title: 'Do you ship to countries outside the EU?',
    text: 'Excepturi velit laborum, perspiciatis nemo perferendis reiciendis aliquam possimus dolor sed! Dolore laborum ducimus veritatis facere molestias!',
  },
];

function App() {
  return (
    <div>
      <Accordion data={faqs} />
    </div>
  );
}

function Accordion({ data }) {
  const [currentOpen, setCurrentOpen] = useState(null);

  return (
    <div className='accordion'>
      {data.map((el, i) => (
        <AccordionItem
          num={i}
          title={el.title}
          text={el.text}
          currentOpen={currentOpen}
          setCurrentOpen={setCurrentOpen}
          key={el.title}
        >
          {/* Not necessary to make it children here, just example */}
          {el.text}
        </AccordionItem>
      ))}
    </div>
  );
}

function AccordionItem({ num, title, currentOpen, setCurrentOpen, children }) {
  const isOpen = num === currentOpen;

  function handleToggle() {
    // if it is already open --> it closes the accordion
    setCurrentOpen(isOpen ? null : num);
  }

  return (
    <div className={isOpen ? 'item open' : 'item'} onClick={handleToggle}>
      <p className='number'>{num < 10 ? `0${num + 1}` : num + 1}</p>
      <p className='title'>{title}</p>
      <p className='icon'>{isOpen ? '-' : '+'}</p>
      {isOpen && <div className='content-box'>{children}</div>}
    </div>
  );
}

export default App;
