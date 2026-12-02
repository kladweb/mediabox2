import { Box, Container, Toolbar } from "@mui/material";
import { appColors } from "../services/appColors.ts";
import { sxParagraphAbout1 } from "../services/sxStyles.ts";

export const PageTopUp = () => {

  return (
    <Container maxWidth="xl">
      <Toolbar disableGutters sx={{flexWrap: 'wrap'}}>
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
          ПРАВИЛА ПОПОЛНЕНИЯ СЧЕТА ILookTV через mediabox со скидкой
        </Box>
        <Box
          component='div'
          sx={{
            m: '0 auto 5rem',
            width: '100%',
            fontSize: {xs: '1rem', md: '1.25rem'},
            fontWeight: '400',
            color: appColors.light1,
            textAlign: 'justify',
          }}
        >
          <Box component='p' sx={sxParagraphAbout1}>
            Пополнение через наш сайт работает только по картам банков РФ.
          </Box>
          <Box
            component='h3'
            sx={{
              m: {xs: '2em auto 0.75em', md: '2em auto 0.5em'},
              width: '100%',
              fontSize: {xs: '1rem', md: '1.5rem'},
              fontWeight: '500',
              color: appColors.mid2,
              textAlign: 'center',
            }}
          >
            Порядок действий
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            1. Выбираете лот пополнения.
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            2. Далее необходимо написать финансовому модератору в телеграм сообщение. Пример сообщения:
          </Box>
          <Box component='p' sx={{m: '1rem  0 0', textIndent: '2em', fontStyle: 'italic'}}>
            "Пополните баланс аккаунта [ваш аккаунт - e-mail, на который зарегистрирован ILookTV] на сумму $6"
          </Box>
          <Box component='p' sx={{mt: 1, textIndent: '2em'}}>
            К сообщению нужно приложить скриншот части главной страницы, где указан ваш e-mail, а также скриншот
            текущего баланса
            Вашего аккаунта ILookTV
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            3. В ответ Вы получите сообщение, содержащее QR код - ссылку для оплаты.
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            4. По ссылке переходите на сайт ЮKassa и производите оплату.
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            5. После успешной оплаты возвращаетесь в телеграм и отправляете скрин чека или квитанции об оплате.
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            6. После отправки чека перейдите на Ваш аккаунт ILookTV. В разделе финансы Вы увидите увеличение баланса
            согласно оплаченного лота.
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            7. Приятного просмотра!
          </Box>
        </Box>
      </Toolbar>
    </Container>
  )
}
