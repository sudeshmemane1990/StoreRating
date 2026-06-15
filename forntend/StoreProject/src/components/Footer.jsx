import React from 'react'
import FooterStyle from '../css/Footer.module.css'

function Footer() {
  return (
    <div>

      <footer ClassName={FooterStyle.footer}>
        <div className="container">
            <div className="row">
                <div className="col-12 text-center">
                    <p>© {new Date().getFullYear()} Store Rating Platform</p>
                </div>
            </div>
        </div>
        
        </footer>
    </div>
  )
}

export default Footer
