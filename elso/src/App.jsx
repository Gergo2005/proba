import './App.css'

function App() {

  return (
    <>
      <Cimsor></Cimsor>
      <SzamSorolas></SzamSorolas>
      <Kartya></Kartya>
      <Tabla></Tabla>
    </>
  )
}

function Cimsor() {

  return (
    <>
      <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">
          <a class="navbar-brand" href="#">Gerike React </a>
        </div>
      </nav>
    </>
  )
}

function SzamSorolas() {
  return (
    <>
      <br></br>
      <ul class="list-group">
        <li class="list-group-item active">Mega Knight</li>
        <li class="list-group-item">Firecracker</li>
        <li class="list-group-item">Electro Dragon</li>
        <li class="list-group-item">Ice Spirit</li>
        <li class="list-group-item">Hog Rider</li>
      </ul>

    </>
  )
}

function Kartya() {
  return (
    <>
      <main className="container mb-5">
        <section class="mb-4">
          <h3>Képes bemutató</h3>
          <div class="row g-3 row-cols-1 row-cols-md-5">
            <div class="col">
              <div class="card tech-card h-100 shadow">
                <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" class="card-img-top" alt="React logo illustration"></img>
                <div class="card-body">
                  <h5 class="card-title">React</h5>
                  <p class="card-text">Komponens-alapú könyvtár: JSX, Hooks, virtuális DOM. Gyakori eszközök: React Router, Zustand/Redux, Next.js. Kezdő projekt: Todo-alkalmazás, komponens könyvtár építése.</p>
                </div>
              </div>
            </div>
            <div class="col">
              <div class="card tech-card h-100 shadow">
                <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/angularjs/angularjs-original.svg" class="card-img-top" alt="Angular illustration"></img>
                <div class="card-body">
                  <h5 class="card-title">Angular</h5>
                  <p class="card-text">Teljes körű keretrendszer TypeScript-tel: DI, RxJS, erős szerkezet nagy projektekhez. Kezdő projekt: egyszerű CRUD alkalmazás Angular CLI-vel.</p>
                </div>
              </div>
            </div>
            <div class="col">
              <div class="card tech-card h-100 shadow">
                <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/vuejs/vuejs-original.svg" class="card-img-top" alt="Vue illustration"></img>
                <div class="card-body">
                  <h5 class="card-title">Vue.js</h5>
                  <p class="card-text">Progresszív keretrendszer: Options API és Composition API, Vuex/Pinia állapotkezelés. Kezdj egy komponens alapú UI klónnal.</p>
                </div>
              </div>
            </div>
            <div class="col">
              <div class="card tech-card h-100 shadow">
                <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/svelte/svelte-original.svg" class="card-img-top" alt="Svelte illustration"></img>
                <div class="card-body">
                  <h5 class="card-title">Svelte</h5>
                  <p class="card-text">Compile-time megközelítés: kevesebb runtime kód, egyszerű reaktivitás. Kezdő projekt: lassan növekvő interaktív widgetek és teljesítményprofilozás.</p>
                </div>
              </div>
            </div>
            <div class="col">
              <div class="card tech-card h-100 shadow">
                <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" class="card-img-top" alt="TypeScript illustration"></img>
                <div class="card-body">
                  <h5 class="card-title">TypeScript / Vanilla JS</h5>
                  <p class="card-text">TypeScript: típusok, interfészek, tsc, jobb szerzői eszközök és refaktorálás. Kezdj egy kicsi, tipizált projektet és tanuld meg az ESLint + Prettier workflow-t.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

function Tabla() {
  return (
    <>
 <main className="container mb-5">
      <section class="mb-4">
        <h3>Összehasonlító táblázat</h3>
        <div class="card shadow rounded">
          <div class="table-responsive">
            <table class="table table-bordered mb-0 bg-white rounded">
              <thead class="table-light">
                <tr>
                  <th>Technológia</th>
                  <th>Tanulási görbe</th>
                  <th>Teljesítmény</th>
                  <th>Legjobb felhasználási terület</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>React</strong></td>
                  <td>Közepes</td>
                  <td>Magas (virtuális DOM)</td>
                  <td>Interaktív SPA-k, nagy ökoszisztéma</td>
                </tr>
                <tr>
                  <td><strong>Angular</strong></td>
                  <td>Meredek</td>
                  <td>Magas (teljes keretrendszer)</td>
                  <td>Vállalati alkalmazások, nagy szervezetek</td>
                </tr>
                <tr>
                  <td><strong>Vue.js</strong></td>
                  <td>Könnyű–közepes</td>
                  <td>Magas</td>
                  <td>Gyors prototípusok, közepes méretű projektek</td>
                </tr>
                <tr>
                  <td><strong>Svelte</strong></td>
                  <td>Könnyű</td>
                  <td>Nagyon magas (kompiled output)</td>
                  <td>Teljesítménykritikus kis és közepes appok</td>
                </tr>
                <tr>
                  <td><strong>TypeScript / Vanilla JS</strong></td>
                  <td>Könnyű–közepes</td>
                  <td>Változó (JS engine függő)</td>
                  <td>Általános cél, kódbázis tisztasága és skálázhatóság</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
  </main>

    </>
  )
}






export default App
