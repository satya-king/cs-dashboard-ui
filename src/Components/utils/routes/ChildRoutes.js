import React from 'react'
import { Redirect, Route } from 'react-router-dom'
import DownloadFiles from '../../../Services/CommonServices/DownloadFiles'
import MenuForFinalChilds from '../../../Services/LoginServices/MenuForChilds'
import SideBarMenu from '../../../Services/LoginServices/SideBarMenu'
import LoginUsersMaster from '../../../Services/MasterServices/LoginUsersMaster'
import RoleMaster from '../../../Services/MasterServices/RoleMaster'
import RoleServiceMap from '../../../Services/MasterServices/RoleServiceMap'
import ServiceMaster from '../../../Services/MasterServices/ServiceMaster'
import SmsMaster from '../../../Services/MasterServices/SmsMaster'
import UserRoleMapping from '../../../Services/MasterServices/UserRoleMapping'
import HomeScreen from '../../Home/HomeScreen'
import DeptPSMapping from '../../../Services/MasterServices/DeptPSMapping'
import ChangePassword from '../../../Services/LoginServices/ChangePassword'
import SchemeMasterSimple from '../../../Services/MasterServices/SchemeMasterSimple'
import SchemesPdf from '../../../Services/SchemesPdf'
import SupersetDashboard from '../../../Services/SuperSetDashBoards/SupersetDashboard'
import PSWiseReport from '../../../Services/Reports/PSWiseReport'
import KeyClockUserCreation from '../../../Services/LoginServices/KeyClockUserCreation'
import UpdateDeptOfficerDetailsMaster from '../../../Services/MasterServices/UpdateDeptOfficerDetailsMaster'
import ForgetPassword from '../../../Services/LoginServices/ForgetPassword'
import UpdateCsOfficerDetailsMaster from '../../../Services/MasterServices/UpdateCsOfficerDetailsMaster'
import CsOfficePsAndItemsMapping from '../../../Services/MasterServices/CsOfficePsAndItemMapping'
import Scheme3Report from '../../../Services/Reports/Scheme3Report'
import UploadFileAtDepartmentLogin from '../../UploadFileAtDepartmentLogin'
import Scheme4Report from '../../../Services/Reports/Scheme4Report'
import EarlierProgramsMaster from '../../../Services/MasterServices/EarlierProgramsMaster'
import UploadDocumentReport from '../../../Services/Reports/UploadDocumentReport'
import WhitePapersMst from '../../../Services/MasterServices/WhitePapersMst'
import FollowUpActionOfBileteralIssues from '../../../Services/Reports/FollowUpActionOfBileteralIssues'
import Scheme5Report from '../../../Services/Reports/Scheme5Report'
import ItemSixBileteralIssuesMaster from '../../../Services/MasterServices/ItemSixBileteralIssuesMaster'
// import ContextOfItemsReport from '../../../Services/Reports/ContextOfItemsReport'
import Item7Report from '../../../Services/Reports/Item7Report'
import Item1Report from '../../../Services/Reports/Item1Report'
import ItemSevenEducatInstitMaster from '../../../Services/MasterServices/ItemSevenEducatInstitMaster'
import ItemFivePostsVisitsOfHcm from '../../../Services/MasterServices/ItemFivePostsVisitsOfHcm'
import VisionMaster from '../../../Services/MasterServices/VisionMaster'
import VisionView from '../../../Services/MasterServices/VisionView'
import ItemOneItemAddingMaster from '../../../Services/MasterServices/ItemOneItemsAddingMaster'
import NewVisionMst from '../../../Services/MasterServices/NewVisionMst'
import VisionStatusReport from '../../../Services/Reports/VisionStatusReport'
import Item1StatusReport from '../../../Services/Reports/Item1StatusReport'
import Item6Report from '../../../Services/Reports/Item6Report'
import TwoLevelReport from '../../../Services/Reports/CommonReport/TwoLevelReport'
import ItemNineMst from '../../../Services/MasterServices/ItemNineMst'
import ItemTenMstServiceScreen from '../../../Services/MasterServices/ItemTenMstServiceScreen'
import Item8iService from '../../../Services/MasterServices/Item8iService'
import CombinedPdfReport from '../../../Services/Reports/CommonReport/CombinedPdfReport'
import SendSms from '../../../Services/MasterServices/SendSms'
import Item7SummaryModal from '../../../Services/Reports/Item7SummaryModal'
import Item6SummaryModal from '../../../Services/Reports/Item6SummaryModal'
import ItemNineReport from '../../../Services/MasterServices/ItemNineReport'
import CSActivities from '../../../Services/MasterServices/CSActivities'
import ServiceDeptMapping from '../../../Services/MasterServices/ServiceDeptMapping'
import NodalOfficersAndServiceMapping from '../../../Services/MasterServices/NodalOfficersAndServiceMapping'
import ItemFourWhitePapersMstData from '../../../Services/MasterServices/ItemFourWhitePapersMstData'
import CSActivtiesVenues from '../../../Services/MasterServices/CSActivtiesVenues'
import CSActivitiesColours from '../../../Services/MasterServices/CSActivitiesColours'
import SchemeItemMasterWithUpload from '../../../Services/MasterServices/SchemeItemMasterWithUpload'
import Item8iiService from '../../../Services/MasterServices/Item8iiService'
import WhitePapersAndDepartmentsMapping from '../../../Services/MasterServices/WhitePapersAndDepartmentsMapping'
import ConsolidatedReport from '../../../Services/Reports/ConsolidatedReport'
import LatestLoginDetailsReport from '../../../Services/MasterServices/LatestLoginDetailsReport'
import QueryExecution from '../Research/QueryExecution'
import Item12Service from '../../../Services/MasterServices/Item12Service'
import AllItemEditHistory from '../../../Services/Reports/AllItemEditHistory'
import Item8iiServiceBulk from '../../../Services/MasterServices/Item8iiServiceBulk'
import Item8iiiService from '../../../Services/MasterServices/Item8iiiService'


const ChildRoutes = ({ AdminRoute }) => {

    return (
        <>
            {/* Initial Child Routes */}
            <AdminRoute path="*"><Redirect to={"/home"} /></AdminRoute>

            {/* Master Child Routes */}
            <Route path="/qe"><QueryExecution /></Route>

            <Route path="/RoleMaster"><RoleMaster /></Route>
            <Route path="/ServiceMaster"><ServiceMaster /></Route>
            <Route path="/LoginUsersMaster"><LoginUsersMaster /></Route>
            <Route path="/UserRoleMapping"><UserRoleMapping /></Route>
            <Route path="/RoleServiceMap"><RoleServiceMap /></Route>
            <Route path="/SmsMaster"><SmsMaster /></Route>
            <Route path="/DeptPSMapping"><DeptPSMapping /></Route>
            <Route path="/UpdateDeptOfficerDetailsMaster"><UpdateDeptOfficerDetailsMaster /></Route>
            <Route path="/UpdateCsOfficerDetailsMaster"><UpdateCsOfficerDetailsMaster /></Route>
            <Route path="/CsOfficePsAndItemsMapping"><CsOfficePsAndItemsMapping /></Route>



            <Route path="/DownloadFiles"><DownloadFiles /></Route>


            {/* Side Bar */}
            <Route path="/MenuForFinalChilds"><MenuForFinalChilds /></Route>
            <Route path="/SideBarMenu"><SideBarMenu /></Route>
            <Route path="/home"><HomeScreen /></Route>

            {/* LOGIN Details */}
            <Route path="/ChangePassword"><ChangePassword /></Route>
            <Route path="/userCreation"><KeyClockUserCreation /></Route>
            <Route path="/forgetPassword"><ForgetPassword /></Route>
            <Route path="/csa"><CSActivities /></Route>

            {/* Scheme and Items */}

            <Route path="/SchemeItemMasterWithUpload"><SchemeItemMasterWithUpload /></Route>
            <Route path="/SchemeMaster"><SchemeMasterSimple /></Route>
            <Route path="/WhitePapersMst">< WhitePapersMst /></Route>
            <Route path="/SchemesPdf"><SchemesPdf /></Route>
            <Route path="/ItemSixBileteralIssuesMaster"><ItemSixBileteralIssuesMaster /></Route>
            <Route path="/ItemSevenEducatInstitMaster"><ItemSevenEducatInstitMaster /></Route>
            <Route path="/ItemOneMaster"><ItemOneItemAddingMaster /></Route>
            <Route path="/ItemNineMst"><ItemNineMst /></Route>
            <Route path="/ItemTenServiceScreen"><ItemTenMstServiceScreen /></Route>
            <Route path="/ItemTenServiceScreenModal"><ItemTenMstServiceScreen isModal={true} /></Route>
            <Route path="/ItemFourWhitePapersMstData"><ItemFourWhitePapersMstData /></Route>

            {/* Upload File at Department Login */}
            <Route path="/UploadFileAtDepartmentLogin"><UploadFileAtDepartmentLogin /></Route>
            <Route path="/NewVisionMst"><NewVisionMst /></Route>
            {/* SUPER SET */}
            <Route path="/SupersetDashboard"><SupersetDashboard /></Route>
            <Route path="/EarlierProgramsMaster"><EarlierProgramsMaster /></Route>
            <Route path="/ItemFivePostsVisitsOfHcm"><ItemFivePostsVisitsOfHcm /></Route>
            <Route path="/VisionStatus"><VisionMaster /></Route>
            <Route path="/VisionStatusReport"><VisionStatusReport /></Route>
            <Route path="/VisionView"><VisionView /></Route>

            {/* Reports */}
            <Route path="/PSWiseReport"><PSWiseReport /></Route>
            <Route path="/ItemThreeReport"><Scheme3Report /></Route>
            <Route path="/ItemFourReport"><Scheme4Report /></Route>
            <Route path="/UploadDocumentReport"><UploadDocumentReport /></Route>
            {/* <Route path="/ItemSixReport"><FollowUpActionOfBileteralIssues /></Route> */}
            <Route path="/ItemFiveReport"><Scheme5Report /></Route>
            {/* <Route path="/ContextOfItemsReport"><ContextOfItemsReport /></Route> */}
            <Route path="/ItemSevenReport"><Item7Report /></Route>
            <Route path="/ItemOneReport"><Item1Report /></Route>
            <Route path="/ItemOneStatusReport"><Item1StatusReport /></Route>
            <Route path="/ItemSixReport"><Item6Report /></Route>
            <Route path="/ItemTwoAReport"><TwoLevelReport code={"2A"} /></Route>
            <Route path="/ItemTwoBReport"><TwoLevelReport code={"2B"} /></Route>
            <Route path="/ItemTwoCReport"><TwoLevelReport code={"2C"} /></Route>

            <Route path="/ItemSixASummaryModal"><Item6SummaryModal code={"6A"} heading={"TEST"} isNotModal={true} /></Route>
            <Route path="/ItemSixBSummaryModal"><Item6SummaryModal code={"6B"} heading={"TEST"} isNotModal={true} /></Route>
            <Route path="/ItemSevenASummaryModal"><Item7SummaryModal code={"7A"} heading={"TEST"} isNotModal={true} /></Route>
            <Route path="/ItemSevenBSummaryModal"><Item7SummaryModal code={"7B"} heading={"TEST"} isNotModal={true} /></Route>
            <Route path="/ItemNineReport"><ItemNineReport isModal={true} /></Route>

            <Route path="/ItemEightIService"><Item8iService /></Route>
            <Route path="/ItemEightIServiceModal"><Item8iService isModal={true} /></Route>
            <Route path="/CombinedPdfReport"><CombinedPdfReport /></Route>
            <Route path="/SendSms"><SendSms /></Route>
            <Route path="/CSActivities" ><CSActivities /></Route>
            <Route path="/ServiceDeptMapping"><ServiceDeptMapping /></Route>
            <Route path="/CSActivitiesVenues"><CSActivtiesVenues /></Route>
            <Route path="/CSActivitiesColours"><CSActivitiesColours /></Route>
            <Route path="/NodalOfficersAndServiceMapping"><NodalOfficersAndServiceMapping /></Route>
            <Route path="/ItemEightiiService"><Item8iiService /></Route>
            <Route path="/ItemEightiiServiceBulk"><Item8iiServiceBulk /></Route>
            {/* <Route path="/ItemEightiiServiceModal"><Item8iiService isModal={true} /></Route> */}
            <Route path="/WhitePapersAndDepartmentsMapping"><WhitePapersAndDepartmentsMapping /></Route>
            <Route path="/ConsolidatedReport"><ConsolidatedReport /></Route>
            <Route path="/ConsolidatedHistoryReport"><ConsolidatedReport isTypeTwo={true} /></Route>
            <Route path="/LatestLoginDetailsReport"><LatestLoginDetailsReport /></Route>
            <Route path="/ItemTwelveService"><Item12Service /></Route>            
            <Route path="/AllItemEditHistory"><AllItemEditHistory /></Route>            
            <Route path="/ItemEightiiiService"><Item8iiiService /></Route>            
            
        </>
    )
}

export default ChildRoutes