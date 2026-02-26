import React from 'react'
import { useTranslation } from 'react-i18next'

const Header = () => {
    const {t} = useTranslation()
  return (
    <>
    
    <div>
        <div>
            <div>
                <ul>
                    <li>
                        <select>
                            <option value="">{t("header.title")}</option>
                        </select>
                
                    </li>
                </ul>
            </div>
        </div>
    </div>
    
    </>
  )
}

export default Header