import { HashRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { ReportLoading, ReportLoadError } from "./pages/실시간통계/ReportLoadState";
import Dashboard from "./pages/client/Dashboard";
import DashboardLogin from "./pages/client/DashboardLogin";
import AttentionIndex from "./pages/client/AttentionIndex";

// admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminCompanyList from "./pages/admin/AdminCompanyList";
import AdminTermsManager from "./pages/admin/AdminTermsManager";
import AdminLogs from "./pages/admin/AdminLogs";
import AdminUserManagement from "./pages/admin/AdminUserManagement";

//moment pages
import MomentIndex from "./pages/moment/MomentIndex"
import MomentDescription from "./pages/moment/MomentDescription"
import KakaoMomentTermsModal from "./pages/moment/KakaoMomentTermsModal"

//privacy
import NPassPrivacyPolicy from "./privacy/NPassPrivacyPolicy"
import NPassPrivacyPolicy2 from "./privacy/NPassPrivacyPolicy1.1";
import PrivacyV11Document2 from "./privacy/PrivacyV11Document1.1";
import ClauseStaticDocument from "./privacy/ClauseStaticDocument";
import Isms_BiztingPrivacy from "./privacy/isms_BiztingPrivacyv1.0";
import BiztingPrivacyV11 from "./privacy/isms_BiztingPrivacyv1.1";
import BiztingPrivacyV09 from "./privacy/isms_BiztingPrivacyv0.9";
import Isms_NpassPrivacy from "./privacy/isms_N-PassPrivacyv1.0";
import Isms_BiztingTerms from "./privacy/isms_BiztingTermsv1.0";
import BiztingTermsV12 from "./privacy/BiztingTermsv1.2";
import SignUp from "./pages/client/SignUp_v1.0";

//Latte
import LatteEventPage from "./pages/client/LatteEventPage"
import BiztalkcenterBiztingindex from "./pages/client/BiztalkcenterBiztingindex"
import Bizting2027IndexPage from "./pages/client/index/bizting2027indexPage"

//JungKwangJang
import JUNGKWANJANG_6eventPage from "./pages/eventpage/JUNGKWANJANG_6eventPage"
import JKJEventPage from "./pages/eventpage/JUNGKWANJANG_6eventPage";
import JUNGKWANJANG_8eventPage from "./pages/eventpage/JUNGKWANJANG_8eventPage"

//Mart
import Mart_example from "./pages/eventpage/Mart_example"
import Mart_example2 from "./pages/eventpage/Mart_example2"
import Mart_example3 from "./pages/eventpage/Mart_example3"
import Mart_example4 from "./pages/eventpage/Mart_example_3"
import Mart_example5 from "./pages/eventpage/Mart_example5"
import Mart_example6 from "./pages/eventpage/Mart_example6"
import Mart_policy from "./privacy/Mart_marketingv1.1"

//Main
import MainPage from "./pages/main/MainPage"

//Chabio
import Cha_example from "./pages/eventpage/Cha_example"
import Cha_example2 from "./pages/eventpage/Cha_example2"
import Cha_example3 from "./pages/eventpage/Cha_examole3"

//bizting propose
import PersonalEventPagev1 from "./pages/eventpage/PersonalEventPagev1.0"
import PersonalEventPagev2 from "./pages/eventpage/PersonalEventPagev1.1"

//edms
import EDMS_page from "./pages/edms/EDMS_page";


import DeutschMotorsEventPage from "./pages/eventpage/DeutschMotorsEventPage";
import DBPromyEventPage from "./pages/eventpage/DBPromyEventPage";

import DBBabyFairEventPage from "./pages/eventpage/DBBabyFairEventPage";
import DBPetFairEventPage from "./pages/eventpage/DBPetFairEventPage";

//비즈톡 · 비즈팅 소개 페이지
import BiztalkBizting from "./pages/biztalk/BiztalkBizting";

const BiztingReport = lazy(() => import("./pages/실시간통계/BiztingReport").catch(() => ({ default: ReportLoadError })));
const BiztingReportV11 = lazy(() => import("./pages/실시간통계-v1.1/BiztingReport").catch(() => ({ default: ReportLoadError })));
const MessageStatsDetail = lazy(() => import("./pages/발송통계-v1.1/MessageStatsDetail").catch(() => ({ default: ReportLoadError })));

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/eventpage/DeutschMotorsEventPage" element={<DeutschMotorsEventPage />} />
        <Route path="/eventpage/DBBabyFairEventPage" element={<DBBabyFairEventPage />} />
        <Route path="/eventpage/DBPetFairEventPage" element={<DBPetFairEventPage />} />
        <Route path="/eventpage/DBPromyEventPage" element={<DBPromyEventPage />} />

        {/* 비즈톡 · 비즈팅 소개 */}
        <Route path="/Biztalk/Bizting" element={<BiztalkBizting />} />
        <Route path="/real-time-statistics/*" element={<Suspense fallback={<ReportLoading />}><BiztingReport /></Suspense>} />
        <Route path="/real-time-statistics-v1.1/*" element={<Suspense fallback={<ReportLoading />}><BiztingReportV11 /></Suspense>} />
        <Route path="/message-statistics-v1.1" element={<Suspense fallback={<ReportLoading />}><MessageStatsDetail /></Suspense>} />

        <Route path="*" element={<MainPage />} />

        <Route path="/MomentIndex" element={<MomentIndex />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/DashboardLogin" element={<DashboardLogin />} />
        <Route path="/AttentionIndex" element={<AttentionIndex />} />

        {/* admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/company" element={<AdminCompanyList />} />
        <Route path="/admin/terms" element={<AdminTermsManager />} />
        <Route path="/admin/logs" element={<AdminLogs />} />
        <Route path="/admin/users" element={<AdminUserManagement />} />

        {/* moment */}
        <Route path="/moment/description" element={<MomentDescription />} />
        <Route path="/moment/KMTermsModal" element={<KakaoMomentTermsModal />} />

        {/* Latte */}
        <Route path="/moment/LatteEventPage" element={<LatteEventPage />} />

        {/* 보안 */}
        <Route path="/pricacy/npassprivacypolicy" element={<NPassPrivacyPolicy />} />
        <Route path="/pricacy/NPassPrivacyPolicy2" element={<NPassPrivacyPolicy2 />} />
        <Route path="/pricacy/PrivacyV11Document2" element={<PrivacyV11Document2 />} />
        <Route path="/pricacy/ClauseStaticDocument" element={<ClauseStaticDocument />} />
        <Route path="/privacy/isms_BiztingPrivacy" element={<Isms_BiztingPrivacy/>} />
        <Route path="/privacy/isms_BiztingPrivacyv1.1" element={<BiztingPrivacyV11/>} />
        <Route path="/privacy/isms_BiztingPrivacyv0.9" element={<BiztingPrivacyV09/>} />
        <Route path="/privacy/isms_NpassPrivacy" element={<Isms_NpassPrivacy />} />
        <Route path="/privacy/BiztingTerms" element={<Isms_BiztingTerms />} />
        <Route path="/privacy/BiztingTermsv1.2" element={<BiztingTermsV12 />} />
        <Route path="/client/SignUp_v1.0" element={<SignUp />} />

        {/* 정관장 */}
        <Route path="/eventpage/JUNGKWANJANG_6eventPage" element={<JUNGKWANJANG_6eventPage />} />
        <Route path="/eventpage/JUNGKWANJANG_8eventPage" element={<JUNGKWANJANG_8eventPage />} />
        <Route path="/eventpage/JKJEventPage" element={<JKJEventPage />} />

        {/* 마트 */}
        <Route path="/eventpage/Mart_example" element={<Mart_example />} />
        <Route path="/eventpage/Mart_example2" element={<Mart_example2 />} />
        <Route path="/eventpage/Mart_example3" element={<Mart_example3 />} />
        <Route path="/eventpage/Mart_example4" element={<Mart_example4 />} />
        <Route path="/eventpage/Mart_example5" element={<Mart_example5 />} />
        <Route path="/eventpage/Mart_example6" element={<Mart_example6 />} />
        <Route path="/eventpage/Mart_policy" element={<Mart_policy />} />
    

        {/* 차바이오텍 */}
        <Route path="/eventpage/Cha_example" element={<Cha_example />} />
        <Route path="/eventpage/Cha_example2" element={<Cha_example2 />} />
        <Route path="/eventpage/Cha_example3" element={<Cha_example3 />} />

        {/* 비즈팅 제안서 */}
        <Route path="/eventpage/PersonalEventPagev1" element={<PersonalEventPagev1 />} />
        <Route path="/eventpage/PersonalEventPagev2" element={<PersonalEventPagev2 />} />

        {/* EDMS */}
        <Route path="/edms/EDMS_page" element={<EDMS_page />} />

        {/* index */}
        <Route path="/client/BiztalkcenterBiztingindex" element={<BiztalkcenterBiztingindex />} />
        <Route path="/client/index/bizting2027indexPage" element={<Bizting2027IndexPage />} />
        
      </Routes>
    </HashRouter>
  );
}