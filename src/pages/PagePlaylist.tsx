import { Box, Container, Toolbar } from "@mui/material";
import { appColors } from "../services/appColors.ts";
import Link from '@mui/material/Link';
import { useParams } from "react-router-dom";
import type { ITranslate } from "../types/typesBox.ts";
import { useTranslation } from "react-i18next";

export const PagePlaylist = () => {
  const {t}: ITranslate = useTranslation();
  const currentLang = useParams();
  const lang = currentLang.language;
  const sxParagraphAbout2 = {mt: 1, textIndent: '2em'};

  return (
    <Container maxWidth="xl">
      <Toolbar disableGutters sx={{flexWrap: 'wrap', pb: '5rem'}}>
        <Box
          component='h1'
          sx={{
            m: {xs: '4.5em auto 0.75em', md: '3.5em auto 0.5em'},
            width: '100%',
            fontSize: {xs: '1.2rem', md: '1.75rem'},
            fontWeight: '500',
            color: appColors.mid2,
            textAlign: 'center',
            textWrap: 'balance'
          }}
        >
          {t('playlist:head')}
        </Box>
        <Box
          component='div'
          sx={{
            m: '0 auto',
            width: '100%',
            fontSize: {xs: '1rem', md: '1.25rem'},
            fontWeight: '400',
            color: appColors.light1,
            textAlign: 'left',
          }}
        >
          <Box component='p' sx={sxParagraphAbout2}>
            {t('playlist:dsr1')}
          </Box>
          <Box component='p' sx={{display: 'inline-block', mt: 1, textIndent: '2em'}}>
            {t('playlist:dsr2')}
          </Box>
          <Link
            href={`/${lang}/lists/mediabox`}
            underline="hover"
            target="_blank"
            sx={{ml: "0.5em", color: `${appColors.mid2}`}}
          >
            {t('playlist:dsr3')}
          </Link>
          <Box component='p' sx={sxParagraphAbout2}>
            {t('playlist:dsr4')}
          </Box>
          {/*<Box component='p' sx={sxParagraphAbout2}>*/}
          {/*  {t('playlist:dsr5')}*/}
          {/*</Box>*/}
          <Box component='p' sx={{display: 'inline-block', mt: 1, textIndent: '2em'}}>
            {t('playlist:dsr6')}
          </Box>
          <Link
            href="https://t.me/webmediamaster"
            underline="hover"
            target="_blank"
            sx={{ml: "0.5em", color: `${appColors.mid2}`}}
          >
            {'@WebMediaMaster'}
          </Link>
          {/*<Link to="https://t.me/webmediamaster" sx={{display: "inline-block"}}>@webmaster</Link>*/}
          <Box component='p' sx={sxParagraphAbout2}>
            {t('playlist:dsr7')}
          </Box>
        </Box>
        <Box
          component='div'
          sx={{
            m: '0 auto 1rem',
            width: '100%',
            fontSize: {xs: '1rem', md: '1.25rem'},
            fontWeight: '400',
            color: appColors.light1,
            textAlign: 'justify',
          }}
        >
          <Box component='p' sx={{
            textAlign: 'center',
            color: `${appColors.mid2}`,
            fontSize: {xs: '1rem', md: '1.2rem'},
            fontWeight: '500',
          }}>
            {t('playlist:relax')}
          </Box>
          <Box component='p' sx={{
            textAlign: 'center',
            color: `${appColors.mid2}`,
            fontSize: {xs: '1rem', md: '1.2rem'},
            fontWeight: '500',
          }}>
            {t('playlist:limit')}
          </Box>
        </Box>
      </Toolbar>
    </Container>
  )
}
