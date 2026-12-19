import { useTranslation } from "react-i18next";
import { Box, Card, CardContent, CardMedia, Typography } from '@mui/material';
import { appColors } from "../services/appColors";
import { operators } from "../data/dataIPTV";
import type { ITranslate, PropsOperator } from "../types/typesBox";
import i18n from "../services/i18n.ts";
import { NavLink, useNavigate, useParams } from "react-router-dom";

export const CardChoosing = ({operator}: PropsOperator) => {
  const {t}: ITranslate = useTranslation();
  const navigate = useNavigate();
  const currentLang = useParams();
  const lang = currentLang.language;
  const prices: string[] = `${t(`operators:price-${operator}`)}`.split('-');
  const descriptions: string[] = `${t(`operators:description-${operator}`)}`.split('-');
  const links: string[] = operators[operator as keyof (typeof operators)]['links'];
  const mirrors: string[] = links.slice(1);

  const handlerOperator = (link: string): void => {
    window.open(link);
  }

  return (
    <Card
      component='div'
      sx={{
        margin: "1.5em auto",
        display: 'block',
        backgroundColor: appColors.light1,
        transition: '1s',
        border: `solid 5px ${appColors.mid2}`,
        borderRadius: '1em'
      }}
    >
      <CardMedia
        component="img"
        height="100"
        image={`/img/operators/${operator.toLowerCase()}.webp`}
        alt={operator}
        sx={{margin: "1em 0 -1em", objectFit: "contain"}}
      />
      <CardContent sx={{textAlign: 'left', color: `${appColors.dark2}`}}>
        <Typography gutterBottom component="h6"
                    sx={{fontSize: {xs: '1rem', md: '1.25rem'}}}
        >
          {t('operators:price')}
        </Typography>
        <Typography gutterBottom component="div"
                    sx={{
                      fontSize: {xs: '0.9rem', md: '1.25rem'},
                      lineHeight: {xs: '1.5rem', md: '1.75rem'},
                      color: `${appColors.mid1}`,
                      whiteSpace: 'pre-wrap',
                    }}
        >
          {
            <ul style={{margin: 0}}>
              {
                prices.map((price, i) => (
                  <li key={i}>{price}</li>
                ))
              }
            </ul>
          }
        </Typography>
        <Typography gutterBottom component="h6"
                    sx={{mt: '1em', fontSize: {xs: '1rem', md: '1.25rem'}}}
        >
          {t('operators:description')}
        </Typography>
        <Typography gutterBottom
                    component="div"
                    sx={{
                      fontSize: {xs: '0.9rem', md: '1.25rem'},
                      lineHeight: {xs: '1.5rem', md: '1.75rem'},
                      color: `${appColors.mid1}`
                    }}
        >
          {
            <ul style={{margin: 0, listStyleImage: "url('/img/icons/arrow.webp')", whiteSpace: 'pre-wrap'}}>
              {
                descriptions.map((description, i) => (
                  <li key={i}>{description}</li>
                ))
              }
            </ul>
          }
        </Typography>
        {
          operator === "mediabox" ?
            <Box
              component='button'
              onClick={(): void => {
                navigate(`/${lang}${links[0]}`);
              }}
              sx={{
                display: 'inline-block',
                p: '0.6em 1em 0.5em',
                mt: '1em',
                textDecoration: 'none',
                color: `${appColors.mid2}`,
                fontSize: {xs: '1rem', md: '1.1rem'},
                fontWeight: '400',
                backgroundColor: `${appColors.mid1}`,
                borderRadius: '0.75em',
                border: 'none',
                cursor: 'pointer',
                transition: '0.2s',
                ':hover': {
                  opacity: '0.8',
                  transition: '0.2s'
                }
              }}
            >
              {t('operators:linkOwn')}
            </Box> :
            <Box
              component='button'
              onClick={(): void => {
                handlerOperator(links[0]);
              }}
              sx={{
                display: 'inline-block',
                p: '0.6em 1em 0.5em',
                mt: '1em',
                textDecoration: 'none',
                color: `${appColors.mid2}`,
                fontSize: {xs: '1rem', md: '1.1rem'},
                fontWeight: '400',
                backgroundColor: `${appColors.mid1}`,
                borderRadius: '0.75em',
                border: 'none',
                cursor: 'pointer',
                transition: '0.2s',
                ':hover': {
                  opacity: '0.8',
                  transition: '0.2s'
                }
              }}
            >
              {t('operators:link')}
            </Box>
        }
        {
          (mirrors.length > 0) ?
            <div>
              {
                mirrors.map((mirror: string, i: number) =>
                  <Box
                    key={i}
                    component='button'
                    onClick={(): void => {
                      handlerOperator(mirror);
                    }}
                    sx={{
                      display: 'inline-block',
                      p: '0.4em 0.5em',
                      m: '1em 0.5em 0 0',
                      textDecoration: 'none',
                      color: `${appColors.mid2}`,
                      fontSize: '1.1em',
                      fontWeight: '400',
                      backgroundColor: `${appColors.mid1}`,
                      borderRadius: '0.5em',
                      border: 'none',
                      cursor: 'pointer',
                      transition: '0.2s',
                      ':hover': {
                        opacity: '0.8',
                        transition: '0.2s'
                      }
                    }}
                  >
                    {`${t('operators:mirror')}${i + 1}`}
                  </Box>
                )
              }
            </div>
            :
            null
        }
        {
          (i18n.exists(`operators:topup-${operator}`)) ?
            <NavLink
              to={`/${lang}/topup`}
              className='nav-cards'
            >
              <Box
                component='div'
                sx={{
                  display: 'inline-block',
                  p: '0.4em 1em 0.5em',
                  mt: '1em',
                  textDecoration: 'none',
                  color: `${appColors.mid1}`,
                  fontSize: {xs: '1rem', md: '1.1rem'},
                  fontWeight: '400',
                  borderRadius: '0.75em',
                  border: 'solid 3px',
                  cursor: 'pointer',
                  transition: '0.2s',
                  ':hover': {
                    opacity: '0.8',
                    transition: '0.2s'
                  }
                }}
              >
                {t(`operators:topup-${operator}`)}
              </Box>
            </NavLink> :
            null
        }
      </CardContent>
    </Card>
  );
}
