import './App.css'
import UserCard from './components/UserCard'
import Button from './components/Button'
import CounterApp from './components/CounterApp'
import Grandparent from './components/Grandparent'
import UserForm from './components/UserForm'

function App() {
  return (
    <div className="dashboard">
      <header>
        <h1>React Props Mastery</h1>
        <p>Comprehensive demonstration of props, validation, and patterns</p>
      </header>

      <div className="task-grid">
        {/* Task 1 */}
        <section className="task-section">
          <h2> Basic Props Flow</h2>
          <UserCard name="John" age={25} city="Chennai" isAdmin={true} />
        </section>

        {/* Task 2 */}
        <section className="task-section">
          <h2>defaultProps + propTypes</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button label="Primary Button" onClick={() => alert('Primary clicked')} />
            <Button
              label="Secondary Button"
              variant="secondary"
              onClick={() => alert('Secondary clicked')}
            />
          </div>
        </section>

        {/* Task 3 */}
        <section className="task-section">
          <h2> Child → Parent Callback</h2>
          <CounterApp />
        </section>

        {/* Task 4 */}
        <section className="task-section">
          <h2> Multi-Level Props Drilling</h2>
          <Grandparent />
        </section>

        {/* Task 5 */}
        <section className="task-section">
          <h2> Form + Validation</h2>
          <UserForm
            initialData={{ name: "Dhana", email: "jd@gmail.com" }}
            onSubmit={data => alert(JSON.stringify(data, null, 2))}
          />
        </section>
      </div>

      <footer>
        built with ❤️ and React
      </footer>
    </div>
  )
}

export default App
