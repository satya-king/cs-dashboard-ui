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
export const BILL_GENERATED_DETAILS =API_URL + '/generatedBillDetails'
export const BILL_SCHEMES = API_URL+'/getBillSchemes'
export const BILL_PUSH_TO_CFMS = API_URL +'/billPushToSap'
export const BILL_PUSH_TO_CFMS_PD = API_URL +'/pdBills'
export const DELETE_BENEFICIARY_DATA =API_URL+'/deleteBeneficiaryData'
export const EXCEL_UPLOAD_BULK_BENEFICIARY_DATA =API_URL+'/excelUploadBulkBeneficiaryData'
export const VALIDATE_BENEFICIARY_DATA =API_URL+'/validateBeneficiaryData'
export const VALID_BENEFICIARY_DATA =API_URL+'/validBeneficiaryData'
export const INVALID_BENEFICIARY_DATA =API_URL+'/inValidBeneficiaryData'
export const BENEFICIARY_DATA_UPLOAD_STATUS =API_URL+'/isBeneficiaryDataUploadedStatus'
export const BENEFICIARY_DATA_VALIDATED_STATUS =API_URL+'/isBeneficiaryDataValidatedStatus'
export const DELETE_EXCELE_UPLOAD_BULK_BENEFICIARY_DATA=API_URL+'/deleteExcelUploadBulkBeneficiaryData'
export const SAVE_VALIDATED_BULK_BENEFICIARY_DATA = API_URL+'/saveValidatedBulkBeneficiaryData'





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

//Sms Master
export const GET_SMS_MASTER = API_URL + '/getSmsMstDtls'
export const SAVE_SMS_MASTER = API_URL + "/saveSmsMstDtls"
export const UPDATE_SMS_MASTER = API_URL + "/updateSmsMstDtls/"
export const DELETE_SMS_MASTER = API_URL + '/deleteSmsMstDtls/'

//  Bill Scheme Master
export const GET_BILL_SCHEME_MST = API_URL + '/getBillSchemeMst'
export const SAVE_BILL_SCHEME_MST = API_URL + '/saveBillSchemeMst'
export const UPDATE_BILL_SCHEME_MST = API_URL + '/updateBillSchemeMst/'
export const DELETE_BILL_SCHEME_MST = API_URL + '/deleteBillSchemeMSt/'

//  Bill Dept Scheme Master
export const GET_BILL_DEPT_SCHEME_MST = API_URL + '/getBillSchemeDeptMst'
export const SAVE_BILL_DEPT_SCHEME_MST = API_URL + '/saveBillSchemeDeptMst'
export const UPDATE_BILL_DEPT_SCHEME_MST = API_URL + '/updateBillSchemeDeptMst/'
export const DELETE_BILL_DEPT_SCHEME_MST = API_URL + '/deleteBillSchemeDeptMst/'

// Fin Year List 
export const GET_BILL_YEAR_LIST = API_URL + '/getBillYearList'

//  Bill Budget Master
export const GET_BILL_BUDGET_MST = API_URL + '/getBudgetMst'
export const SAVE_BILL_BUDGET_MST = API_URL + '/saveBudgetMst'
export const UPDATE_BILL_BUDGET_MST = API_URL + '/updateBudgetMst/'
export const DELETE_BILL_BUDGET_MST = API_URL + '/deleteBudgetMst/'

//  Adhar Account Master
export const GET_SCHEMES_FROM_WITH_ACT_RELATED = API_URL + '/getSchemesfromSchemeMstwithActRelated'
export const GET_ADHAR_ACCOUNT_MST = API_URL + '/getBankPaymentsActInfo'
export const SAVE_ADHAR_ACCOUNT_MST = API_URL + '/saveBankPaymentsActInfo'
export const UPDATE_ADHAR_ACCOUNT_MST = API_URL + '/updateBankPaymentsActInfo/'
export const DELETE_ADHAR_ACCOUNT_MST = API_URL + '/deleteBankPaymentsActInfo/'

// export const FILE_TO_DOWNLOAD = API_URL + '/RD/generate-file'
export const FILE_TO_DOWNLOAD = API_URL + '/RD/download-txt'
export const GET_NO_OF_FILES = API_URL + '/RD/getNoOfFiles'
export const GET_RESET_DATA = API_URL + '/RD/deleteData'
export const GET_NEXT_SEQ_VALUE = API_URL + '/RD/getNextSeqValue'
export const UPLOAD_EXCEL_FILE = API_URL + '/RD/uploadFile'

// Bank Payments (Aadhar) File Generation
export const GET_DEPT_DATA_FOR_BANK_PAY_FILE_GEN = API_URL + '/getDeptDataForBankPayFileGen'
export const GET_SCHEME_DATA_FOR_BANK_PAY_FILE_GEN = API_URL + '/getSchemeDataForBankPayFileGen'
export const GET_YEAR_DATA_FOR_BANK_PAY_FILE_GEN = API_URL + '/getYearDataForBankPayFileGen'
export const GET_NO_OF_FILES_FOR_BANK_PAY_ADHAR_FILE_GEN = API_URL + '/getnoOfFilesForBankPayFileGen'
export const GET_NO_OF_FILES_AFTER_INSERT = API_URL + '/getnoOfFilesAfterInsertForBankPayFileGen'
export const GET_FILE_DOWNLOAD_FOR_BANK_PAY_ADHAR_FILE_GEN = API_URL + '/getFileDownloadForBankPayFileGen'
export const GET_FILE_NAME = API_URL + '/getFileName'


//Bank Payments (Aadhar) Upload
export const UPLOAD_EXCEL_AADHAR_DATA = API_URL + '/UploadAadharData'
export const GET_UPLOADED_AADHAR_DATA_BEFORE_VALIDATION = API_URL + '/getExcelUploadedAadharDataBeforeValidation'
export const VALIDATE_AADHAR_FILE_DATA = API_URL + '/validateAadharFileData'
export const VALID_AADHAR_DATA = API_URL + '/afterValidationGetValidAadharData'
export const INVALID_AADHAR_DATA = API_URL + '/afterValidationGetInValidAadharData'
export const GET_AADHAR_DETAILS_UPLOADED_STATUS = API_URL + "/isAdharDetailsUploadedStatus"
export const GET_AADHAR_DETAILS_VALIDATED_STATUS = API_URL + "/isAdharDetailsValidatedStatus"
export const SAVE_UPLOADED_AADHAR_DATA = API_URL + '/forwardAadharDetails'
export const DELETE_TEMP_AADHAR_DATA = API_URL + '/deleteExcelUploadAadharData'


//logout
export const LOGOUT = API_URL + '/auth/logout'





