import Section1 from "./components/Section1/Section1"

const App = () => {

  const users = [
    {
      img: 'https://i.pinimg.com/1200x/18/86/94/18869450e4819e2a42249a510a0c7865.jpg',
      intro: 'A telepathic child hiding secrets behind a cheerful smile. In a world of lies, her innocence becomes her greatest strength',
      color:'red',
      tag: 'Telepathic '
    },
    {
      img: 'https://i.pinimg.com/1200x/83/2b/04/832b040b37c6aaa0487c4a1c81850e82.jpg',
      color:'seagreen',
      intro: 'Driven by love and loss, he walks a path of relentless courage. Every battle he fights carries the hope of saving his family.',
      tag: 'Fighter'
    },
    {
      img: 'https://i.pinimg.com/1200x/15/79/e7/1579e75b5db4d800ef86b43f09b5cf87.jpg',
      color:'navy',
      intro: 'A soul tied across time, searching for meaning beyond her world. Her story unfolds where dreams, destiny, and love collide.',
      tag: 'Emotional'
    },
    {
      img: 'https://i.pinimg.com/1200x/9c/b0/94/9cb094823878d275bea53e8d5f7ec1b3.jpg',
      color:'blue',
      intro: 'Blessed with limitless power, he stands above all others. Behind his playful smile lies a burden only the strongest can carry.',
      tag: 'Overpowered'
    },
    {
      img:'https://i.pinimg.com/1200x/b2/9e/f3/b29ef389f6a415459f47c2d2b7d4eeea.jpg',
      intro:'Graceful on the outside, yet full of unspoken emotions within. Her quiet strength and charm leave a lasting impression.',
      color:'brown',
      tag:'Elegant'
    },
    {
      img:'https://i.pinimg.com/1200x/9e/8b/ee/9e8bee7b413a5234f93336d2af5b0883.jpg',
      intro:'Once the weakest, now risen as the shadow of absolute power. His journey proves that true strength is born from struggle.',
      color:'blue',
      tag:'Dark'
    },
    {
      img:'https://i.pinimg.com/1200x/49/88/11/498811568af22e85045ea8973d661406.jpg',
      intro:'A curious mind that sees truth where others see nothing. Her calm intelligence turns mysteries into simple answers.',
      color:'black',
      tag:'Apothecary'
    },
    {
      img:'https://i.pinimg.com/1200x/40/db/69/40db69c48c5f4d41c3dedbf7164a2706.jpg',
      intro:'A man of elegance whose beauty hides deeper secrets. Every move he makes is wrapped in mystery and control.',
      color:'purple',
      tag:'Prince'
    },
    {
      img:'https://i.pinimg.com/1200x/d3/a2/dc/d3a2dc2b3d30a3c9151784859530c82c.jpg',
      intro:'A cursed king who thrives in chaos and destruction. His presence alone turns fear into reality.',
      color:'darkred',
      tag:'Villain'
    },
    {
      img:'https://i.pinimg.com/1200x/f3/3a/f8/f33af848eb6662587b00dd34d2fdb94e.jpg',
      intro:'A perfect spy living behind a carefully crafted identity. In a fake family, he slowly discovers real emotions.',
      color:'darkgreen',
      tag:'Strategist'
    }
  ]

  return (
    <div>
      <Section1 users={users}/>
    </div>
  )
}

export default App