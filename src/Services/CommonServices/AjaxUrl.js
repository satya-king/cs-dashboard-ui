import { API_URL } from "./ConfigService";

export const GET_MSG = API_URL + "/getMessage"

//Side Bar Menu Get Tiles
export const GET_TILES = API_URL + "/roleMapTiles"

//  Role Master
export const GET_ROLE_MST = API_URL + '/roleMst'
export const SAVE_ROLE_MST = API_URL + '/saveRoleMst'
export const UPDATE_ROLE_MST = API_URL + '/updateRoleMst/'
export const DELETE_ROLE_MST = API_URL + '/deleteNewRoleMst/'
export const GET_ROLE_MAX_ID = API_URL + '/getMaxRoleId'

//cs Activity venues
export const GET_CSACTVITY_MST = API_URL + '/getCsActivitiesVenues'
export const GET_CS_MAX_ID = API_URL + '/getCsActivitiesVenueMaxId'
export const SAVE_CSACTIVITY_MST = API_URL + '/saveVenueMst'
export const UPDATE_CSACTIVITY_MST = API_URL + '/updateVenueMst/'
export const DELETE_CSACTIVITY_MST = API_URL + '/deleteVenueMst/'
//  Color Master
export const GET_COLOR_MST = API_URL + '/getCsActivitiesColors'
export const GET_COLOR_MAX_ID = API_URL + '/getCsActivitiesColorsMaxId'
export const SAVE_COLOR_MST = API_URL + '/saveColorMst'
export const UPDATE_COLOR_MST = API_URL + '/updateColorMst/'
export const DELETE_COLOR_MST = API_URL + '/deleteColorMst/'
//Service Master
export const GET_SERVICE_MST = API_URL + '/getServiceMst'
export const GET_SERVICE_MAX_ID = API_URL + '/getServiceMaxIdMst'
export const GET_PARENT_OPTIONS = API_URL + '/getParentOptions'
export const SAVE_SERVICE_MST = API_URL + '/saveServiceMst'
export const UPDATE_SERVICE_MST = API_URL + '/updateServiceMst/'
export const DELETE_SERVICE_MST = API_URL + '/deleteServiceMst/'

//  Bill DDO Master
export const GET_BILL_DDO_MST = API_URL + '/getBillDdoMst'
export const SAVE_BILL_DDO_MST = API_URL + '/saveBillDdoMst'
export const UPDATE_BILL_DDO_MST = API_URL + '/updateBillDdoMst/'
export const DELETE_BILL_DDO_MST = API_URL + '/deleteBillDdoMst/'

//  Bill Dept Master
export const GET_BILL_DEPT_MST = API_URL + '/getBillDeptMst'
export const SAVE_BILL_DEPT_MST = API_URL + '/saveBillDeptMst'
export const UPDATE_BILL_DEPT_MST = API_URL + '/updateBillDeptMst/'
export const DELETE_BILL_DEPT_MST = API_URL + '/deleteBillDeptMst/'

//  Bill Hoa Master
export const GET_BILL_HOA_MST = API_URL + '/gethoaMst'
export const SAVE_BILL_HOA_MST = API_URL + '/saveHoaMst'
export const UPDATE_BILL_HOA_MST = API_URL + '/updateHoaMst/'
export const DELETE_BILL_HOA_MST = API_URL + '/deleteHoaMSt/'

// Bill Generation 
export const BILL_GENERATION = API_URL + '/billGeneration'
export const BILL_GENERATED_DETAILS = API_URL + '/generatedBillDetails'
export const BILL_SCHEMES = API_URL + '/getBillSchemes'
export const BILL_PUSH_TO_CFMS = API_URL + '/billPushToSap'
export const BILL_PUSH_TO_CFMS_PD = API_URL + '/pdBills'
export const DELETE_BENEFICIARY_DATA = API_URL + '/deleteBeneficiaryData'
export const EXCEL_UPLOAD_BULK_BENEFICIARY_DATA = API_URL + '/excelUploadBulkBeneficiaryData'
export const VALIDATE_BENEFICIARY_DATA = API_URL + '/validateBeneficiaryData'
export const VALID_BENEFICIARY_DATA = API_URL + '/validBeneficiaryData'
export const INVALID_BENEFICIARY_DATA = API_URL + '/inValidBeneficiaryData'
export const BENEFICIARY_DATA_UPLOAD_STATUS = API_URL + '/isBeneficiaryDataUploadedStatus'
export const BENEFICIARY_DATA_VALIDATED_STATUS = API_URL + '/isBeneficiaryDataValidatedStatus'
export const DELETE_EXCELE_UPLOAD_BULK_BENEFICIARY_DATA = API_URL + '/deleteExcelUploadBulkBeneficiaryData'
export const SAVE_VALIDATED_BULK_BENEFICIARY_DATA = API_URL + '/saveValidatedBulkBeneficiaryData'





//  Login User Master
export const GET_LOGIN_USER_MST = API_URL + '/getLoginUserMst'
export const SAVE_LOGIN_USER_MST = API_URL + '/saveLoginUserMst'
export const UPDATE_LOGIN_USER_MST = API_URL + '/updateLoginUserMst/'
export const DELETE_LOGIN_USER_MST = API_URL + '/deleteLoginUserMst/'

//UserRoleMapping
export const GET_USER_ROLE_MAP_LIST = API_URL + "/getUserroleMappedData"
export const GET_LOGIN_USER_NOT_MAPPED_MST = API_URL + "/getLoginUserNotMappedMst"
export const SAVE_USER_ROLE_MAPPING = API_URL + "/saveUserRoleMapping"
export const DELETE_USR_ROLE_MAPPING = API_URL + "/deleteUserRoleMapping/"

// Role Service Map
export const GET_MAPPED_SERVICES_BY_ROLE = API_URL + '/getRoleServiceMappedData/'
export const GET_SERVICE_MST_NOT_MAPPED = API_URL + '/getServiceMstNotMapped'
export const SAVE_ROLE_SERVICE_MAP = API_URL + '/saveRoleServiceMappedData'
export const DELETE_ROLE_SERVICE_MAP = API_URL + '/deleteRoleServiceMappedData/'

// Fin Year List 
export const GET_BILL_YEAR_LIST = API_URL + '/getBillYearList'

// export const FILE_TO_DOWNLOAD = API_URL + '/RD/generate-file'
export const FILE_TO_DOWNLOAD = API_URL + '/RD/download-txt'
export const GET_NO_OF_FILES = API_URL + '/RD/getNoOfFiles'
export const GET_RESET_DATA = API_URL + '/RD/deleteData'
export const GET_NEXT_SEQ_VALUE = API_URL + '/RD/getNextSeqValue'
export const UPLOAD_EXCEL_FILE = API_URL + '/RD/uploadFile'

// logout
export const LOGOUT = API_URL + '/auth/logout'

// change password
export const CHANGE_PASSWORD = API_URL + '/auth/changePassword'

//PS DETAILS
export const GET_PS_LIST = API_URL + '/getPSList'
export const GET_PS_MAPPING_LIST = API_URL + '/getPSMappingList'
export const SAVE_MAPPED_DATA = API_URL + '/savePSMappedData'


//  Scheme Items
export const GET_SCHEME_ITEM_MST = API_URL + '/getSchemeItemMst'
export const GET_SCHEME_ITEM_MST_IS_DYNAMIC_FALSE = API_URL + '/getSchemeItemMstIsDynamicFalse'
export const SAVE_SCHEME_ITEM_MST = API_URL + '/saveSchemeItemMst'
export const UPDATE_SCHEME_ITEM_MST = API_URL + '/updateSchemeItemMst/'
export const DELETE_SCHEME_MST_MST = API_URL + '/deleteSchemeItemMst/'
export const GET_SCHEME_MST_MAX_ID = API_URL + '/getMaxSchemeItemId'

export const SCHEME_PDF = API_URL + "/"
export const SCHEME_SUMMARY_PDF = API_URL + "/getSummaryPdf"
export const SCHEME_SUMMARY_4_AND_5_PDF = API_URL + "/getSummary4and5Pdf"
export const SCHEME_ITEM_4_AND_5_PDF = API_URL + "/getItem4and5Pdf"
export const SCHEME_COMBINED_PDF = API_URL + "/getItemPdf"

export const GET_SCHEME_MST = API_URL + '/getNewSchemeMst'
export const SAVE_SCHEME_MST = API_URL + '/saveNewSchemeMst'
export const SAVE_CSDA = API_URL + '/saveCsDailyActivities'
export const SAVE_EARLIER_MST = API_URL + '/saveActivity3Mst'
export const SAVE_VISION_MST = API_URL + '/saveItemOneVisionMaster'
export const SAVE_VISION_MST1 = API_URL + '/saveItemOneVisionMaster1'
export const SAVE_NO_OF_INDICATORS_DATA = API_URL + '/saveNoOfIndicators'
export const UPDATE_NO_OF_INDICATORS_DATA = API_URL + '/updateNoOfIndicators/'
export const GET_NO_OF_INDICATORS_DATA = API_URL + '/getNoOfIndicators'
export const GET_VALIDATION_CHECK_DEPT_ID_ITEM_IDS = API_URL + '/getValidationCheckDeptIdItemIds'
export const GET_UNIQUE_ITEM_SL_NO_AND_ITEM_ID_DATA = API_URL + '/getUniqueItemSlNoandItemIdDData'

export const UPDATE_VISION_MST1 = API_URL + '/updateItemOneVisionMaster/'
export const DELETE_ITEM_ONE_VISION_MST = API_URL + '/deleteItemOneVisionMaster/'
export const SAVE_ANNEXURE_MST = API_URL + '/saveActivity4Mst'
export const UPDATE_ANNEXURE_MST = API_URL + '/updateActivity4Mst/'
export const UPDATE_SCHEME_MST = API_URL + '/updateNewSchemeMst/'
export const UPDATE_EARLIER_MST = API_URL + '/updateActivity3Mst/'
export const UPDATE_VISION_MST = API_URL + '/updateItemOneVisionMaster/'
export const DELETE_SCHEME_MST = API_URL + '/deleteNewSchemeMst/'
export const DELETE_EARLIER_MST = API_URL + '/deleteActivity3Mst/'
export const DELETE_ANNEXURE_MST = API_URL + '/deleteActivity4Mst/'
export const GET_SCHEME_MAX_ID = API_URL + '/getMaxSchemeId'
export const GET_EARLIER_MAX_ID = API_URL + '/getActivity3MaxIdMst'
export const GET_VISION_MAX_ID = API_URL + '/getMaxCsTxnId'
export const GET_ANNEXURE_MAX_ID = API_URL + '/getActivity4MaxIdMst'
export const GET_UPDATED_HISTORY = API_URL + '/getUpdatedHistory'

export const GET_PDF_SCHEME_ITEMS = API_URL + '/getPdfSchemeItems'
export const GET_EARLIER_MST_DATA = API_URL + '/getActivity3Mst'
export const GET_VISIONALL_MST_DATA = API_URL + '/getMainItemOneTableVisionMaster'
export const GET_ANNEXURE_MST_DATA = API_URL + '/getActivity4Mst'
export const GET_DEPTLIST_MST = API_URL + "/deptList";
export const GET_ANEXLIST_MST = API_URL + "/annexList";
export const GET_WHITE_PAPERS_LIST = API_URL + "/getWhitePapersList";
export const GET_DEPTLIST_DEPT_HIERARCHY = API_URL + "/findAllDeptByDeptHierarchy";

// Dept Officer Details Update
export const UPDATE_DEPT_OFFICER_DETAILS = API_URL + "/updateDeptOfficerDetails/";

// Cs Officer Details Update
export const GET_ROLES_FOR_UPDATE_OFFICER_DETAILS = API_URL + "/getRolesListForUpdateCsOfficerDetails";
export const GET_CS_OFFICER_DETAILS_LIST = API_URL + "/getLoginUserMstByRoleId";
export const UPDATE_CS_OFFICER_DETAILS = API_URL + "/updateCsOfficerDetails/";

// Mapping of CS Office And Items
export const GET_CS_OFFICERS_LIST = API_URL + "/getCsOfficersList";
export const GET_MAPPING_OF_CS_OFFICERS_AND_ITEMS_LIST = API_URL + "/getMappingofCsOfficersAndItemsList";
export const SAVE_MAPPING_OF_CS_OFFICERS_AND_ITEMS_LIST = API_URL + "/saveMappingofCsOfficersAndItemsList";



// Upload File at Department Login
export const GET_ALL_ITEMS_FOR_UPLOAD_FILE_DEPT = API_URL + "/getAllItemsForUploadFileDept";
export const SAVE_UPLOAD_FILE_AT_DEPT_LOGIN = API_URL + "/saveUploadFileatDeptLogin";

// Upload Document Report
export const GET_UPLOAD_FILE_DATA = API_URL + "/getUploadDocumentReport";


// Suepr set
export const GET_SUPERSET_TOKEN = API_URL + "/guestToken/"

//PSSummaryReport
export const GET_PS_DATA_FOR_REPORT = API_URL + "/getPSDataForReport"
export const GET_PS_SUMMARY_DATA_FOR_REPORT = API_URL + "/getPSSummaryDataForReport"
export const GET_PS_DETAILS_DATA_FOR_REPORT = API_URL + "/getPSDetailsDataForReport"

export const GET_PS_WISE_DETAILS = API_URL + "/getPSWiseDetailsByScheme"
export const GET_SCHEME_3_SUMMARY = API_URL + "/get3SchemeSummary"
export const GET_SCHEME_3_DETAILS = API_URL + "/get3SchemeDetailsByStatus"
export const GET_SCHEME_3_DETAILS_BY_SCHEME_NAME = API_URL + "/get3SchemeDetailsBySchemeStatus"

export const GET_SCHEME_4_SUMMARY = API_URL + "/get4SchemeSummary"
export const GET_SCHEME_4_DETAILS = API_URL + "/get4SchemeDetailsByStatus"
export const GET_SCHEME_5_SUMMARY = API_URL + "/get5SchemeSummary"
export const GET_SCHEME_5_DETAILS = API_URL + "/get5SchemeDetailsByStatus"

//Follow-up action on Bilateral Issues with Telangana 
export const GET_BI_LITERAL_ISSUES_LIST = API_URL + "/getBileteralIssuesList"
export const GET_VISION_DATA_LIST = API_URL + "/getItemOneReport"

//Follow-up action on Bilateral Issues with Telangana Master
export const GET_BILETERAL_ISSUES_ITEM_SIX_MST = API_URL + "/getBileteralIssuesItemSixMst"
export const SAVE_BILETERAL_ISSUES_ITEM_SIX_MST = API_URL + "/saveBileteralIssuesItemSixMst"
export const UPDATE_BILETERAL_ISSUES_ITEM_SIX_MST = API_URL + "/updateBileratalIssuesItemSixMst/"
export const DELETE_BILETERAL_ISSUES_ITEM_SIX_MST = API_URL + "/deleteBileratalIssuesItemSixMst/"


//Item Seven  Master  (Educational Institutes)
export const GET_STATUS_BY_ITEM_SEVEN_MST = API_URL + "/getStatusMstByItemIdSeven"
export const GET_EDUCATIONAL_INSTITUTES_ITEM_SEVEN_MST = API_URL + "/getEducationalInstitItemSevenMst"
export const SAVE_EDUCATIONAL_INSTITUTES_ITEM_SEVEN_MST = API_URL + "/saveEducationalInstitItemSevenMst"
export const UPDATE_EDUCATIONAL_INSTITUTES_ITEM_SEVEN_MST = API_URL + "/updateEducationalInstitItemSevenMst/"
export const DELETE_EDUCATIONAL_INSTITUTES_ITEM_SEVEN_MST = API_URL + "/deleteEducationalInstitItemSevenMst/"

// Example Report

export const GET_SCHEME_3_SUMMARYA = API_URL + "/get4SchemeSummary"
export const GET_SCHEME_3_DETAILSA = API_URL + "/get3SchemeDetailsByStatus"


//KeyClock User Creation
export const KEY_CLOCK_CREATE_USER = API_URL + '/auth/createUser'
export const KEY_CLOCK_RESET_PASSWORD = API_URL + '/auth/resetUserPassword'
export const SAVE_FORGET_PASSWORD_VERIFICATION = API_URL + '/auth/generateOTP'
///item 5
export const SAVE_ITEM_FIVE_MST = API_URL + '/saveActivity5Mst'
export const UPDATE_ITEM_FIVE_MST = API_URL + '/updateActivity5Mst/'
export const DELETE_ITEM_FIVE_MST = API_URL + '/deleteActivity5Mst/'
export const GET_ITEM_FIVE_MAX_ID = API_URL + '/getActivity5MaxIdMst'
export const GET_ITEM_FIVE_MST_DATA = API_URL + '/getActivity5Mst'


///Item 7
export const GET_ITEM_7_NAMES = API_URL + '/getItem7Names'
export const GET_ITEM_7_SUMMARY = API_URL + "/getItem7Summary"
export const GET_ITEM_7_DETAILS = API_URL + "/getItem7DataForReport"

// Item 1 Master
export const GET_ITEM_NAME_DROP_DOWN = API_URL + '/getItemNameDropDown'
export const GET_ITEM_NAME_DROP_DOWN_WITH_DEPT_ID = API_URL + '/getItemNamesbyDeptId'
export const GET_ITEM_ONE_MST = API_URL + '/getItemOneVisionMaster'
export const GET_MAX_NO_OF_ITEM = API_URL + '/getMaxNoOfItem'
export const SAVE_ITEM_ONE_MST = API_URL + '/saveItemOneMst'
export const UPDATE_ITEM_ONE_MST = API_URL + '/updateItemOneMst/'

export const GET_ITEM_1_SUMMARY = API_URL + "/getItem1Summary"
export const GET_ITEM_1_DETAILS = API_URL + "/getItem1ADetailsPdf"
export const GET_ITEM_1_PDF = API_URL + "/getItem1APdf"

export const GET_ITEM_7_SUMMARY_PDF = API_URL + "/getItem7SummaryPdf"
export const GET_ITEM_7_DETAILS_PDF = API_URL + "/getItem7DetailsPdf"
///Item 7
export const GET_ITEM_6_NAMES = API_URL + '/getItem6Names'
export const GET_ITEM_6_SUMMARY = API_URL + "/getItem6Summary"
export const GET_ITEM_6_DETAILS = API_URL + "/getItem6DetailsByStatus"
export const GET_ITEM_6_DETAILS_BY_CMO = API_URL + "/getItem6DetailsByStatusAndCmo"
export const GET_ITEM_6_DETAILS_BY_DEPT = API_URL + "/getItem6DetailsByStatusAndDept"
export const GET_ITEM_6_SUMMARY_PDF = API_URL + "/getItem6SummaryPdf"
export const GET_ITEM_6_DETAILS_PDF = API_URL + "/getItem6DetailsPdf"

//  Item 9
export const GET_NINE_ITEM_TABLE_TYPES = API_URL + "/getNineItemTypes"
export const GET_NINE_PROJECT_TYPES = API_URL + "/getNineProjectTypes"
export const GET_ITEM_NINE_TOTAL_DATA = API_URL + "/getNineData"
export const GET_MAX_NO_OF_SUB_ITEM_ID_FOR_NINE = API_URL + "/getNineMaxSerialNo"
export const SAVE_NINE_ITEM_SERVICE = API_URL + "/saveItemNine"
export const UPDATE_NINE_ITEM_SERVICE = API_URL + "/updateItemNine"
export const VIEW_ITEM_9_PDF = API_URL + "/getItem9DetailsPdf"

//  Item 10 
export const GET_TEN_ITEM_TYPES = API_URL + "/getTenItemTypes"
export const GET_ITEM_TEN_TOTAL_DATA = API_URL + "/getItemTenData"
export const GET_COMPANY_TYPE_DATA = API_URL + "/getCompanyType"
export const GET_ITEM_TEN_SIZE = API_URL + "/getTenItemSize"
export const GET_ITEM_TEN_CATEGORY = API_URL + "/getTenItemCategory"
export const GET_ITEM_TEN_DISTRICT = API_URL + "/getTenItemDist"
export const GET_MAX_NO_OF_SUB_ITEM_ID_FOR_TEN = API_URL + "/getTenMaxSerialNo"
export const SAVE_TEN_ITEM_SERVICE = API_URL + "/saveItemTen"
export const UPDATE_TEN_ITEM_SERVICE = API_URL + "/updateItemTen"




///all report calls
export const GET_ITEM_DETAILS = API_URL + "/getItemDetails"
export const GET_ITEM_NAME_BY_ITEM_ID = API_URL + "/getItemNameBySchemeName"
export const GET_ITEM_8_FIELDS = API_URL + "/getItemEightIFields"
export const GET_ITEM_8_SAVE = API_URL + "/saveItemEightI"
export const GET_ITEM_8_UPDATE = API_URL + "/updateItemEightI"
export const GET_SEC_DEPT = API_URL + "/getSecDept"
export const GET_HOD_DEPT = API_URL + "/getHod"
export const GET_TYPE_EIGHT_MAIN_DATA = API_URL + "/getItemEightIMainDate"
export const GET_TYPE_EIGHT_BC_DATA_BY_TXN_ID = API_URL + "/getItemEightISubMainDate"
export const GET_TYPE_EIGHT_MAX_ID = API_URL + "/getMaxItemId"

export const GET_ITEM_10_DETAILS_PDF = API_URL + "/getItem10Pdf"
export const GET_COMBINED_DETAILS_PDF = API_URL + "/makeCombinedPdfByDeptCode"


// Item8 Report Pdf Generation 
export const GET_ITEM8_REPORT_PDF_GEN = API_URL + "/getItem8ReportPdfGeneration"

// Item13 Report Pdf Generation 
export const GET_ITEM_13_REPORT_PDF_GEN = API_URL + "/getItem13ReportPdfGeneration"

// Sms Sending 
export const GET_TEMPLATE_BY_SENDER = API_URL + "/smsTemplateBySenderType"

export const SEND_SMS = API_URL + "/sendSms"
export const GET_ALL_ITEM_SEC_SUMMARY_PDF = API_URL + "/getItemSummarySecWise"


export const GET_ITEM2_SEC_WISE_SUMMARY_PDF = API_URL + "/get2SecWiseSummaryPdf"
export const GET_ITEM13_SEC_WISE_SUMMARY_PDF = API_URL + "/getItem13SecWiseSummaryPdf"
export const GET_ITEM_6_SUMMARY_SEC_WISE_PDF = API_URL + "/getItem6SecWiseSummaryPdf"
export const GET_ITEM_9_SUMMARY_SEC_WISE = API_URL + "/getItemNineSummarySecWise"

//CS Activities 
export const GET_CS_ACTIVITIES_DATA = API_URL + "/getCsDailyActivities"
export const UPDATE_CS_ACTIVITIES_DATA = API_URL + "/updateCsDailyActivities/"
export const DELETE_CS_ACTIVITIES_DATA = API_URL + "/deleteCsDailyActivities/"
export const GET_CS_ACTIVITIES_DATA_PRINT = API_URL + "/getCsActivitiesPdf"
export const GET_CS_ACTIVITIES_COLORS = API_URL + "/getCsActivitiesColors"
export const GET_CS_ACTIVITIES_VENUES = API_URL + "/getCsActivitiesVenues"

//Service Dept Mapping
export const GET_MST_SERVICES = API_URL + "/getServices"
export const GET_DEPARTMENTS = API_URL + "/getDepartments"
export const SAVE_SERVICE_DEPT_MAPPED_DATA=API_URL +"/saveServiceDeptMapping"

//Nodal Officers And Service Mapping
export const GET_NODAL_OFFICER_AND_SERVICE_MAPPING=API_URL +"/getServicesForNodalOfficers"
export const SAVE_NODAL_OFFICER_AND_SERVICE_MAPPING=API_URL +"/saveNodalOfficerServiceMapping"


// White Papers Item4 Mst Data

//  Role Master
export const GET_WHITE_PAPER_MST_DATA = API_URL + '/whitePaperMstData'
export const SAVE_WHITE_PAPER_MST_DATA = API_URL + '/saveWhitePaperMstData'
export const UPDATE_WHITE_PAPER_MST_DATA = API_URL + '/updateWhitePaperMstData/'
export const DELETE_WHITE_PAPER_MST_DATA = API_URL + '/deleteNewWhitePaperMstData/'
export const GET_WHITE_PAPER_MST_MAX_ID = API_URL + '/getMaxWhitePaperMstDataId'

//Item 8(ii)
export const REVIEW_OF_FINANCIAL_POSITION_WITH_FPS=API_URL +"/getReviewOfFinancialPosition"
export const getItem8iiALabels=API_URL +"/getItem8iiALabels"
export const saveItem8iiALabels=API_URL +"/saveItem8iiALabels"

export const REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_A=API_URL +"/getReviewOfFinancialPositionWithFPSDetails"
export const REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_B=API_URL +"/getReviewOfFinancialPositionWithFPSDetailsForB"
export const REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_C=API_URL +"/getReviewOfFinancialPositionWithFPSDetailsForC"
export const REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_Cii=API_URL +"/getReviewOfFinancialPositionWithFPSDetailsForCii"
export const UPDATE_REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_A=API_URL +"/updateReviewOfFinancialPositionWithFPSDetails_A/"
export const UPDATE_REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_A_Bulk=API_URL +"/updateReviewOfFinancialPositionWithFPSDetails_A_Bulk"
export const UPDATE_REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_B=API_URL +"/updateReviewOfFinancialPositionWithFPSDetails_B/"
export const UPDATE_REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_C=API_URL +"/updateReviewOfFinancialPositionWithFPSDetails_C/"

//white papers and dept mapping
export const GET_WHITE_PAPERS__DEPT_MAPPED_DATA=API_URL +"/getWhitePapersAndDeptMappingData"
export const SAVE_WHITE_PAPERS__DEPT_MAPPED_DATA=API_URL +"/saveWhitePapersAndDeptMapping"
export const ITEM_DETAIL_PDF = ""

// Latest Login Details Report 
export const GET_LATEST_LOGIN_DETAILS_REPORT = API_URL + '/getLatestLoginDetailsReport'
export const GET_ALL = API_URL + '/getAll'
export const SAVE_ITEM = API_URL + '/saveItem'
export const ITEM_12_MAX_ID = API_URL + '/item12MaxId'
export const GET_ALL_ITEM_CHANGE_HISTORY = API_URL + '/getAllItemChangeHistory'
export const GET_ITEM_CHANGE_HISTORY = API_URL + '/getItemChangeHistory'
export const GET_EIGHT_II_B_C_DATA = API_URL + '/get8iiBCData'
export const GET_HEIGHT_II_B_C_DATA = API_URL + '/get8iiBCHeaders'
export const SAVE_EIGHT_II_B_C_DATA = API_URL + '/save8iiBCData'
export const SAVE_HEADERS_EIGHT_II_B_C_DATA = API_URL + '/save8iiBCHeaders'
export const GET_GCINFO_EXCEL = API_URL + '/getExcel'
export const GET_GCINFO_PDF = API_URL + '/getPdf'