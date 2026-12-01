import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Button, {
  BackButton,
  LinkButton,
  NavigationButton,
} from './components/ui/Button'
import './App.css'

function App() {
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <section aria-labelledby="button-gallery-title" className="button-gallery">
          <h2 id="button-gallery-title">Button components</h2>
          <div className="button-gallery__row">
            <Button>Button primary</Button>
            <Button
              icon={
                <svg viewBox="0 0 16 16">
                  <path d="m3 8 3.2 3.2L13 4.5" />
                </svg>
              }
            >
              Primary with icon
            </Button>
            <Button variant="secondary">Button Secondary</Button>
            <Button
              icon={
                <svg viewBox="0 0 16 16">
                  <path d="m3 8 3.2 3.2L13 4.5" />
                </svg>
              }
              variant="secondary"
            >
              Secondary with icon
            </Button>
            <Button variant="tertiary">Tertiary</Button>
            <Button disabled>Disabled</Button>
            <LinkButton href="#next-steps">Link-button</LinkButton>
            <BackButton />
            <NavigationButton
              direction="previous"
              label="Предыдущая"
              title="Тема 2"
            />
            <NavigationButton
              direction="next"
              label="Следующая"
              title="Тема 2"
            />
          </div>
          <div className="button-gallery__dark">
            <h3>Dark theme</h3>
            <div className="button-gallery__row">
              <Button theme="dark">Button primary</Button>
              <Button
                icon={
                  <svg viewBox="0 0 16 16">
                    <path d="m3 8 3.2 3.2L13 4.5" />
                  </svg>
                }
                theme="dark"
              >
                Primary with icon
              </Button>
              <Button theme="dark" variant="secondary">
                Button Secondary
              </Button>
              <Button theme="dark" variant="tertiary">
                Tertiary
              </Button>
              <LinkButton href="#next-steps" theme="dark">
                Link-button
              </LinkButton>
              <BackButton theme="dark" />
              <NavigationButton
                direction="previous"
                label="Предыдущая"
                theme="dark"
                title="Тема 2"
              />
              <NavigationButton
                direction="next"
                label="Следующая"
                theme="dark"
                title="Тема 2"
              />
            </div>
          </div>
        </section>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
