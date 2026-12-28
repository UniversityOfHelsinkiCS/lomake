import './Footer.scss'
import { useTranslation } from 'react-i18next'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import { images } from '../../util/common'

export const Footer = () => {
  const { t } = useTranslation()

  return (
    <>
      <div style={{ height: '10em', marginTop: 'auto' }} />
      <footer className="footer">
        <div>
          <Link underline="hover" sx={{ position: 'absolute', 'top': 20, alignItems: "stretch" }} href="https://toska.dev/">
              <Typography variant="regularToska" >{t('aboutPage:broughtBy')}</Typography>
              <br />
              <img alt="toska-logo" src={images.toska_color} style={{ width: '75px', height: 'auto' }} />
          </Link>
        </div>
      </footer>
    </>
  )
}
