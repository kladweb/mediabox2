import { Navigate, Route, Routes } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import { MainLayout } from "../layouts/MainLayout.tsx";
import { PageMain } from "../pages/PageMain.tsx";
import { PageChoosingOperator } from "../pages/PageChoosingOperator.tsx";
import { PageChannels } from "../pages/PageChannels";
import { PageOperators } from '../pages/PageOperators';
import { PageDevices } from '../pages/PageDevices';
import { PagePlayers } from "../pages/PagePlayers";
import { PageManual } from "../pages/PageManual";
import { PageCinemas } from "../pages/PageCinemas";
import { PageAbout } from "../pages/PageAbout";
import { CategoriesOperator } from "../components/CategoriesOperator.tsx";
import { Blank } from "../components/Blank";
import type { ITranslateI18n } from "../types/typesBox.ts";
import { PageTopUp } from "../pages/PageTopUp.tsx";
// import { PagePlaylist } from "../pages/PagePlaylist.tsx";

export const PagesRouter = () => {
  const {i18n}: ITranslateI18n = useTranslation();
  const lang = i18n.language === 'en' ? 'en' : 'ru';

  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${lang}`} replace/>}/>
      <Route path='/:language' element={<MainLayout/>}>
        <Route path='' element={<PageMain/>}/>
        <Route path='choose' element={<PageChoosingOperator/>}/>
        <Route path='lists' element={<PageChannels/>}>
          <Route path=':operator' element={<CategoriesOperator/>}/>
        </Route>
        <Route path='iptv' element={<PageOperators/>}/>
        <Route path='iptv/:operator' element={<PageDevices/>}/>
        <Route path='iptv/:operator/:devices' element={<PageDevices/>}/>
        <Route path='iptv/:operator/:devices/:device' element={<PagePlayers/>}/>
        <Route path='iptv/:operator/:devices/:device/:player' element={<PageManual/>}/>

        <Route path='media' element={<PageDevices/>}/>
        <Route path='media/:devices' element={<PageCinemas/>}/>
        <Route path='media/:devices/:player' element={<PageManual/>}/>

        {/*<Route path='media' element={<PageCinemas/>}/>*/}
        {/*<Route path='media/:player' element={<PageManual/>}/>*/}
        <Route path='faq' element={<Blank/>}/>
        <Route path='about' element={<PageAbout/>}/>
        {/*<Route path='topup' element={<Blank/>}/>*/}
        <Route path='topup' element={<PageTopUp/>}/>
        {/*<Route path='playlist' element={<PagePlaylist/>}/>*/}
        <Route path='playlist' element={<Blank/>}/>
      </Route>
      {/*<Route path='/blank' element={<Blank/>}/>*/}
      <Route path='*' element={<Navigate to='/'/>}/>
    </Routes>
  );
}
