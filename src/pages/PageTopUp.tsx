import { useEffect, useState } from "react";
import { Box, CardMedia, CircularProgress, Container, Stack, Toolbar } from "@mui/material";
import { appColors } from "../services/appColors.ts";
import { sxParagraphAbout1 } from "../services/sxStyles.ts";
import { type IDataLot } from "../data/dataIPTV.ts";

export const PageTopUp = () => {
  const MESSAGE1 = "Покупка%20лота%20"
  const MESSAGE2 = ".%20Мой%20аккаунт%20ILookTV%3A%20%5BВаш%20e-mail%5D."
  const MESSAGE3 = " Принадлежность%20аккаунта%20подтверждаю%20скриншотом."

  const buyLot = (id: number, isAllow: boolean) => {
    if (!isAllow) return;
    const link = 'https://t.me/webmediamaster?text=' + MESSAGE1 + id + MESSAGE2 + MESSAGE3;
    window.open(link, '_blank', 'noopener,noreferrer');
  }

  const [dataLots, setDataLots] = useState<IDataLot[] | null>(null);

  const loadPrices = async () => {
    fetch(`https://642dd59966a20ec9cea70c6c.mockapi.io/tasks`, {
      method: 'GET',
      headers: {'content-type': 'application/json'},
    })
      .then(res => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error("Something went wrong!");
        }
      })
      .then(data => {
        console.log(data);
        if (Array.isArray(data)) {
          setDataLots(data);
        } else {
          throw new Error("Данные некорректны!");
        }
      })
      .catch(error => {
        const errorInfo = "Ошибка чтения поста с mockapi: " + error;
        console.log(errorInfo);
      })
  }

  const loader = (
    <Box component="div"
         sx={{
           width: '100%',
           height: '100vh',
           display: 'flex',
           justifyContent: 'center',
           alignItems: 'center',
         }}>
      <Stack sx={{color: `${appColors.mid2}`, display: 'block'}}>
        <CircularProgress color="inherit" sx={{textAlign: 'center'}}/>
      </Stack>
    </Box>
  );

  useEffect(() => {
    loadPrices();
  }, [])

  if (!dataLots) {
    return (
      <>
        {loader}
      </>
    )
  }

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
          Порядок пополнения счета ILookTV через mediabox со скидкой
        </Box>
        <Box
          component='div'
          sx={{
            m: '0 auto 2rem',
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
          <Box component='p' sx={sxParagraphAbout1}>
            1. Выберите доступный лот пополнения (лоты открываются при наличии оборотных средств). После клика по лоту вы
            перейдете в Telegram финансового модератора.
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            2. Далее необходимо написать финансовому модератору в телеграм сообщение с указанием номера лота и e-mail,
            на который зарегистрирован Ваш аккаунт ILookTV.
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            Пример сообщения.
          </Box>
          <Box component='p' sx={{m: '1rem  0 0', textIndent: '2em', fontStyle: 'italic'}}>
            "Покупка лота 2. Мой аккаунт ILookTV: *****@**.** (Ваш e-mail). Принадлежность аккаунта подтверждаю
            скриншотом."
          </Box>
          <Box component='p' sx={{mt: 1, textIndent: '2em'}}>
            К сообщению приложите скриншот части главной страницы ILookTV, где указан ваш e-mail.
          </Box>
          <CardMedia
            component="img"
            image={'/img/shared/exampleScr.webp'}
            alt='exampleScr'
            sx={{
              margin: {xs: '0 auto 0.25rem', md: '0.5em auto 1em'},
              display: 'block',
              objectFit: "contain",
              width: '50%',
              transition: '0.2s ease-in-out'
            }}
          />
          <Box component='p' sx={{
            mt: "-1rem",
            textAlign: 'center',
            color: `${appColors.mid21}`,
            fontSize: {xs: '0.9rem', md: '1.1rem'},
            fontWeight: '300',
          }}>
            Пример скриншота
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            3. В ответ Вы получите сообщение, содержащее QR код или ссылку для оплаты.
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            4. Перейдите по ссылке на сайт платежного сервиса ЮKassa (yoomoney) и произведите оплату.
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            5. После успешной оплаты вернитесь в телеграм и сообщаете модератору об оплате. Модератор может попросить
            Вас прислать электронный чек или квитанцию.
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            6. После проверки оплаты перейдите на Ваш аккаунт ILookTV. В разделе финансы Вы увидите увеличение баланса
            на сумму согласно оплаченного лота.
          </Box>
          <Box component='p' sx={sxParagraphAbout1}>
            7. Приятного пользования!
          </Box>
          <Box
            component='h3'
            sx={{
              m: {xs: '1em auto', md: '1em auto'},
              width: '100%',
              fontSize: {xs: '1rem', md: '1.5rem'},
              fontWeight: '500',
              color: appColors.mid2,
              textAlign: 'center',
            }}
          >
            Список лотов
          </Box>
          {
            dataLots.map((lot: IDataLot) => (
              <Box component='div' sx={{flexBasis: '100%'}} key={lot.ID}>
                <Box component='div' sx={{
                  m: '0.7em auto',
                  p: '0.5rem',
                  width: '360px',
                  color: `${lot.available ? appColors.light1 : appColors.light11}`,
                  fontSize: '1.1em',
                  backgroundColor: `${appColors.mid22}`,
                  borderRadius: '0.5em',
                  border: `solid, 2px ${appColors.mid22}`,
                  cursor: `${lot.available ? 'pointer' : 'not-allowed'}`,
                  transition: '1s',
                  ':hover': {
                    transform: `${lot.available ? "scale(1.05)" : "none"}`,
                    transition: '0.4s'
                  },
                  // opacity: `${lot.available ? 1 : 0.5}`
                }}
                     onClick={() => buyLot(lot.ID, lot.available)}
                >
                  <Box component='h2' sx={{
                    color: `${appColors.mid2}`,
                    textAlign: 'center',
                    m: 0, fontSize: {xs: '1rem', md: '1.3rem'},
                    fontWeight: '500',
                  }}>
                    {`Лот ${lot.ID}`}
                  </Box>
                  <Box component='p' sx={{
                    m: 0, fontSize: {xs: '1rem', md: '1.3rem'},
                    fontWeight: '400',
                  }}>
                    {`Зачисляемая сумма: ${lot.amount} $`}
                  </Box>
                  <Box component='p' sx={{
                    m: 0, fontSize: {xs: '1rem', md: '1.3rem'},
                    fontWeight: '400',
                  }}>
                    {`Сумма к оплате: ${lot.price} ₽`}
                    <Box component='span' sx={{
                      m: 0,
                      color: `${appColors.mid21}`,
                      fontSize: {xs: '0.9rem', md: '1.1rem'},
                      fontWeight: '300',
                      opacity: `${lot.available ? 1 : 0.5}`
                    }}>
                      {` (экономия ${lot.discount}%)`}
                    </Box>
                  </Box>
                  {
                    <Box component='p' sx={{
                      color: `${lot.available ? appColors.success : appColors.dark2}`,
                      textAlign: 'center',
                      m: 0, fontSize: {xs: '0.8rem', md: '1rem'},
                      fontWeight: '400',
                    }}>
                      {`${lot.available ? "Доступно" : "Временно недоступно"}`}
                    </Box>
                  }
                </Box>
              </Box>
            ))
          }
          <Box component='p' sx={{
            textAlign: 'center',
            color: `${appColors.mid21}`,
            fontSize: {xs: '0.9rem', md: '1.1rem'},
            fontWeight: '300',
          }}>
            ПРИМЕЧАНИЕ: курс платежной системы $1 = 95₽.
          </Box>
        </Box>
      </Toolbar>
    </Container>
  )
}
