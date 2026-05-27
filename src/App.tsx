import { useState, FormEvent } from 'react'
import './App.css'

type Category = 'melee' | 'fancy' | 'sapphires' | 'custom'

interface FormData {
  name: string
  company: string
  contact: string
  category: Category
  comment: string
}

function App() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    company: '',
    contact: '',
    category: 'melee',
    comment: ''
  })

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    
    const subject = encodeURIComponent('Запрос preview — натуральные камни')
    const body = encodeURIComponent(
      `Имя: ${formData.name}\n` +
      `Компания: ${formData.company}\n` +
      `Telegram/WhatsApp: ${formData.contact}\n` +
      `Категория: ${formData.category}\n` +
      `Комментарий: ${formData.comment}`
    )
    
    window.location.href = `mailto:info@example.com?subject=${subject}&body=${body}`
  }

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Натуральные камни для ювелирных проектов</h1>
          <p className="hero-subtitle">
            Мелкие белые бриллианты для паве и инкрустации, fancy stones 2–4 ct и сапфиры под центральные вставки. Закрытый preview по запросу.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Запросить preview</a>
            <a href="https://t.me/your_telegram" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Написать в Telegram
            </a>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Категории</h2>
          <div className="categories-grid">
            <div className="category-card">
              <h3>Мелкие белые бриллианты</h3>
              <p>Для паве, дорожек, инкрустации часов, гриллз, подвесов и кастомных изделий.</p>
            </div>
            <div className="category-card">
              <h3>Fancy stones 2–4 ct</h3>
              <p>Для центральных вставок, private orders и визуально выразительных ювелирных проектов.</p>
            </div>
            <div className="category-card">
              <h3>Сапфиры</h3>
              <p>Для колец, подвесов, серёг и центральных вставок. Параметры и документы по запросу.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Format Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Формат работы</h2>
          <ul className="format-list">
            <li>Закрытый каталог-витрина по запросу</li>
            <li>Фото и видео по позициям</li>
            <li>Характеристики камней</li>
            <li>Документы по части позиций</li>
            <li>Подбор под конкретный ювелирный проект</li>
            <li>B2B-коммуникация с ювелирами, ателье и закупщиками</li>
          </ul>
        </div>
      </section>

      {/* Audience Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Кому подойдёт</h2>
          <div className="audience-grid">
            <div className="audience-item">Ювелирные мастерские</div>
            <div className="audience-item">Кастомные ателье</div>
            <div className="audience-item">Производители украшений</div>
            <div className="audience-item">Мастера по гриллзам</div>
            <div className="audience-item">Инкрустация часов</div>
            <div className="audience-item">Private orders</div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Как запросить preview</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">Вы указываете интересующую категорию</div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">Мы отправляем короткую подборку</div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">По интересным позициям направляем дополнительные фото, видео и документы</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact-section" id="contact">
        <div className="container">
          <h2 className="section-title">Контакты</h2>
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Свяжитесь с нами</h3>
              <div className="contact-links">
                <a href="https://t.me/your_telegram" target="_blank" rel="noopener noreferrer" className="contact-link">
                  <span>Telegram:</span> @your_telegram
                </a>
                <a href="https://wa.me/70000000000" target="_blank" rel="noopener noreferrer" className="contact-link">
                  <span>WhatsApp:</span> +7XXXXXXXXXX
                </a>
                <a href="mailto:info@example.com" className="contact-link">
                  <span>Email:</span> info@example.com
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Имя</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Ваше имя"
                />
              </div>

              <div className="form-group">
                <label htmlFor="company">Компания</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="Название компании"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact">Telegram или WhatsApp</label>
                <input
                  type="text"
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleInputChange}
                  required
                  placeholder="@username или +7XXX..."
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Интересующая категория</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                >
                  <option value="melee">Melee (мелкие бриллианты)</option>
                  <option value="fancy">Fancy stones 2–4 ct</option>
                  <option value="sapphires">Сапфиры</option>
                  <option value="custom">Custom request</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="comment">Комментарий</label>
                <textarea
                  id="comment"
                  name="comment"
                  value={formData.comment}
                  onChange={handleInputChange}
                  placeholder="Дополнительная информация о проекте"
                />
              </div>

              <div className="form-submit">
                <button type="submit" className="btn btn-primary">
                  Отправить запрос
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Натуральные камни для ювелирных проектов. B2B.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
