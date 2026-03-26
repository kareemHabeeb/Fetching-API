import React from 'react'
import './App.css'
import Cards from './Cards'

const App = () => {
  return (
    <div>
    <main className='whole'>
      <article className='semiwhole'>
        <header className='head'>
          <span className='headspan'>Limited Time: 20% Off Styles ~> Shop Women ~> Shop Men</span>
          <nav className='headnav'>
            <ul className='headleft'>
              <p>WOMEN</p>
              <p>MEN</p>
              <p>SUTAINABILITY</p>
              <p>EVERWORLD</p>
            </ul>
            <span className='headcenter'>Døctør Hush</span>
            <ul className='headright'>
              <p>SEARCH</p>
              <p>ACCOUNT</p>
              <p>BAG</p>
            </ul>
          </nav>
          <div className='headdiv'>
            <p className='divp1'>NEW</p> <p>CULT FAVORITES</p> <p>CLOTHING</p> <p>LINEN</p> <p>DRESSES</p>
           <p>DEMEN</p> <p>TEES</p> <p>SHOES</p> <p>ASSESORIES</p> <p className='divp2'>SALE</p>
          </div>
        </header>
        <div className='hero'>
            <article className='heroart'>
              <ul className='heroul'>
                <h3>SIMPLY FEMININE</h3>
                <p>Effortless silhouettes, forever in your wardrobe. <br />
                A new dress for everymoment.</p>
              </ul>
              <p>SHOP DRESSES</p>
            </article>
        </div>
      </article>
    </main>
    <Cards />
    </div>
  )
}

export default App
