import React from 'react'

export default function Main() {
  const [meme, setMeme] = React.useState({
    topText: 'One does not simply',
    bottomText: 'Walk into Mordor',
    imageUrl: 'http://i.imgflip.com/1bij.jpg',
  })

  const [memes, setMemes] = React.useState([])

  React.useEffect(() => {
    fetch('https://api.imgflip.com/get_memes')
      .then((res) => res.json())
      .then((data) => setMemes(data.data.memes))
  }, [])

  function handleChange(event) {
    const { value, name } = event.currentTarget
    setMeme((pervmeme) => ({ ...pervmeme, [name]: value }))
  }

  function newMeme() {
    const randomNumber = Math.floor(Math.random() * memes.length)
    setMeme((pervmeme) => ({ ...pervmeme, imageUrl: memes[randomNumber].url }))
  }

  return (
    <main>
      <div className="form">
        <label>
          Top Text
          <input
            type="text"
            name="topText"
            onChange={handleChange}
            value={meme.topText}
          />
        </label>

        <label>
          Bottom Text
          <input
            type="text"
            name="bottomText"
            onChange={handleChange}
            value={meme.bottomText}
          />
        </label>
        <button onClick={newMeme}>Get a new meme image 🖼</button>
      </div>
      <div className="meme">
        <img src={meme.imageUrl} alt="" />
        <span className="top">{meme.topText}</span>
        <span className="bottom">{meme.bottomText}</span>
      </div>
    </main>
  )
}
