import axiosLoaderServices from "./axiosLoaderServices";
import axios from "axios";
import { FILE_URL } from "../../Components/utils/URL/UIURLS";
import { BENEFICIARY_DATA_UPLOAD_STATUS, BENEFICIARY_DATA_VALIDATED_STATUS, UPDATE_WHITE_PAPER_MST_DATA, DELETE_WHITE_PAPER_MST_DATA, GET_WHITE_PAPER_MST_MAX_ID, SAVE_WHITE_PAPER_MST_DATA, BILL_GENERATED_DETAILS, BILL_GENERATION, BILL_PUSH_TO_CFMS, BILL_PUSH_TO_CFMS_PD, BILL_SCHEMES, CHANGE_PASSWORD, DELETE_ADHAR_ACCOUNT_MST, DELETE_ANNEXURE_MST, DELETE_BENEFICIARY_DATA, DELETE_BILETERAL_ISSUES_ITEM_SIX_MST, DELETE_BILL_BUDGET_MST, DELETE_BILL_DDO_MST, DELETE_BILL_DEPT_MST, DELETE_BILL_DEPT_SCHEME_MST, DELETE_BILL_HOA_MST, DELETE_BILL_SCHEME_MST, DELETE_COLOR_MST, DELETE_CS_ACTIVITIES_DATA, DELETE_CSACTIVITY_MST, DELETE_EARLIER_MST, DELETE_EDUCATIONAL_INSTITUTES_ITEM_SEVEN_MST, DELETE_EXCELE_UPLOAD_BULK_BENEFICIARY_DATA, DELETE_ITEM_FIVE_MST, DELETE_ITEM_ONE_VISION_MST, DELETE_LOGIN_USER_MST, DELETE_ROLE_MST, DELETE_ROLE_SERVICE_MAP, DELETE_SCHEME_MST, DELETE_SCHEME_MST_MST, DELETE_SERVICE_MST, DELETE_SMS_MASTER, DELETE_TEMP_AADHAR_DATA, DELETE_USR_ROLE_MAPPING, EXCEL_UPLOAD_BULK_BENEFICIARY_DATA, FILE_TO_DOWNLOAD, GET_AADHAR_DETAILS_UPLOADED_STATUS, GET_AADHAR_DETAILS_VALIDATED_STATUS, GET_ACCOUNT_BANK_NAME, GET_ACCOUNT_NO, GET_ADHAR_ACCOUNT_INFO, GET_ADHAR_ACCOUNT_MST, GET_ALL_ITEM_SEC_SUMMARY_PDF, GET_ALL_ITEMS_FOR_UPLOAD_FILE_DEPT, GET_ANEXLIST_MST, GET_ANNEXURE_MAX_ID, GET_ANNEXURE_MST_DATA, GET_BI_LITERAL_ISSUES_LIST, GET_BILETERAL_ISSUES_ITEM_SIX_MST, GET_BILL_BUDGET_MST, GET_BILL_DDO_MST, GET_BILL_DEPT_MST, GET_BILL_DEPT_SCHEME_MST, GET_BILL_HOA_MST, GET_BILL_SCHEME_MST, GET_BILL_YEAR_LIST, GET_CATEGORY_DATA, GET_COLOR_MAX_ID, GET_COLOR_MST, GET_COMBINED_DETAILS_PDF, GET_CS_ACTIVITIES_COLORS, GET_CS_ACTIVITIES_DATA, GET_CS_ACTIVITIES_DATA_PRINT, GET_CS_ACTIVITIES_VENUES, GET_CS_MAX_ID, GET_CS_OFFICER_DETAILS_LIST, GET_CS_OFFICERS_LIST, GET_CSACTVITY_MST, GET_DEPARTMENTS, GET_DEPT_DATA_FOR_BANK_PAY_FILE_GEN, GET_DEPT_LIST_FOR_ITEM_SIX_MST, GET_DEPTLIST_DEPT_HIERARCHY, GET_DEPTLIST_MST, GET_EARLIER_MAX_ID, GET_EARLIER_MST_DATA, GET_EDUCATIONAL_INSTITUTES_ITEM_SEVEN_MST, GET_FILE_DOWNLOAD_FOR_BANK_PAY_ADHAR_FILE_GEN, GET_FILE_NAME, GET_HOD_DEPT, GET_IFSC_CODE, GET_ITEM13_SEC_WISE_SUMMARY_PDF, GET_ITEM2_SEC_WISE_SUMMARY_PDF, GET_ITEM8_REPORT_PDF_GEN, GET_ITEM_10_DETAILS_PDF, GET_ITEM_13_REPORT_PDF_GEN, GET_ITEM_1_DETAILS, GET_ITEM_1_PDF, GET_ITEM_1_SUMMARY, GET_ITEM_6_DETAILS, GET_ITEM_6_DETAILS_BY_CMO, GET_ITEM_6_DETAILS_BY_DEPT, GET_ITEM_6_DETAILS_PDF, GET_ITEM_6_NAMES, GET_ITEM_6_SUMMARY, GET_ITEM_6_SUMMARY_PDF, GET_ITEM_6_SUMMARY_SEC_WISE_PDF, GET_ITEM_7_DETAILS, GET_ITEM_7_DETAILS_PDF, GET_ITEM_7_NAMES, GET_ITEM_7_SUMMARY, GET_ITEM_7_SUMMARY_PDF, GET_ITEM_8_FIELDS, GET_ITEM_8_SAVE, GET_ITEM_8_UPDATE, GET_ITEM_9_SUMMARY_SEC_WISE, GET_ITEM_DETAILS, GET_ITEM_FIVE_MAX_ID, GET_ITEM_FIVE_MST_DATA, GET_ITEM_NAME_BY_ITEM_ID, GET_ITEM_NAME_DROP_DOWN, GET_ITEM_NAME_DROP_DOWN_WITH_DEPT_ID, GET_ITEM_NINE_TOTAL_DATA, GET_ITEM_ONE_MST, GET_ITEM_TEN_CATEGORY, GET_ITEM_TEN_DISTRICT, GET_ITEM_TEN_SIZE, GET_ITEM_TEN_TOTAL_DATA, GET_LATESTS_TILES, GET_LOGIN_USER_ID_LIST, GET_LOGIN_USER_MST, GET_LOGIN_USER_NOT_MAPPED_MST, GET_MAPPED_SERVICES_BY_ROLE, GET_MAPPING_OF_CS_OFFICERS_AND_ITEMS_LIST, GET_MAX_NO_OF_ITEM, GET_MAX_NO_OF_SUB_ITEM_ID_FOR_NINE, GET_MAX_NO_OF_SUB_ITEM_ID_FOR_TEN, GET_MESSAGE, GET_MSG, GET_MST_SERVICES, GET_NEXT_SEQ_VALUE, GET_NINE_ITEM_TABLE_TYPES, GET_NINE_PROJECT_TYPES, GET_NO_OF_FILES, GET_NO_OF_FILES_AFTER_INSERT, GET_NO_OF_FILES_FOR_BANK_PAY_ADHAR_FILE_GEN, GET_NO_OF_INDICATORS_DATA, GET_NODAL_OFFICER_AND_SERVICE_MAPPING, GET_NOT_MAPPED_SERVICES_BY_ROLE, GET_PARENT_OPTIONS, GET_PDF_SCHEME_ITEMS, GET_PS_DATA_FOR_REPORT, GET_PS_DETAILS_DATA_FOR_REPORT, GET_PS_LIST, GET_PS_MAPPING_LIST, GET_PS_SUMMARY_DATA_FOR_REPORT, GET_PS_WISE_DETAILS, GET_RESET_DATA, GET_ROLE_MAX_ID, GET_ROLE_MST, GET_ROLES_FOR_UPDATE_OFFICER_DETAILS, GET_SCHEME_3_DETAILS, GET_SCHEME_3_DETAILS_BY_SCHEME_NAME, GET_SCHEME_3_SUMMARY, GET_SCHEME_4_DETAILS, GET_SCHEME_4_SUMMARY, GET_SCHEME_5_DETAILS, GET_SCHEME_5_SUMMARY, GET_SCHEME_DATA_FOR_BANK_PAY_FILE_GEN, GET_SCHEME_ITEM_MST, GET_SCHEME_MAX_ID, GET_SCHEME_MST, GET_SCHEME_MST_MAX_ID, GET_SCHEMES_FROM_WITH_ACT_RELATED, GET_SEC_DEPT, GET_SERVICE_MAX_ID, GET_SERVICE_MST, GET_SERVICE_MST_NOT_MAPPED, GET_SMS_MASTER, GET_SPONSER_BANK_IN, GET_STATUS_BY_ITEM_SEVEN_MST, GET_SUPERSET_TOKEN, GET_TEMPLATE_BY_SENDER, GET_TEN_ITEM_TYPES, GET_TILES, GET_TYPE_EIGHT_BC_DATA_BY_TXN_ID, GET_TYPE_EIGHT_MAIN_DATA, GET_TYPE_EIGHT_MAX_ID, GET_UNIQUE_ITEM_SL_NO_AND_ITEM_ID_DATA, GET_UPDATED_HISTORY, GET_UPLOAD_FILE_DATA, GET_UPLOADED_AADHAR_DATA_BEFORE_VALIDATION, GET_UPLOADED_EXCEL_AADHAR_DATA, GET_USER_ROLE_MAP_LIST, GET_VALIDATION_CHECK_DEPT_ID_ITEM_IDS, GET_VISION_DATA_LIST, GET_VISION_MAX_ID, GET_VISIONALL_MST_DATA, GET_WHITE_PAPER_MST_DATA, GET_WHITE_PAPERS_LIST, GET_YEAR_DATA_FOR_BANK_PAY_FILE_GEN, INVALID_AADHAR_DATA, INVALID_BENEFICIARY_DATA, KEY_CLOCK_CREATE_USER, KEY_CLOCK_RESET_PASSWORD, LOGOUT, SAVE_ADHAR_ACCOUNT_MST, SAVE_ANNEXURE_MST, SAVE_BILETERAL_ISSUES_ITEM_SIX_MST, SAVE_BILL_BUDGET_MST, SAVE_BILL_DDO_MST, SAVE_BILL_DEPT_MST, SAVE_BILL_DEPT_SCHEME_MST, SAVE_BILL_HOA_MST, SAVE_BILL_SCHEME_MST, SAVE_COLOR_MST, SAVE_CSACTIVITY_MST, SAVE_CSDA, SAVE_EARLIER_MST, SAVE_EDUCATIONAL_INSTITUTES_ITEM_SEVEN_MST, SAVE_FORGET_PASSWORD_VERIFICATION, SAVE_ITEM_FIVE_MST, SAVE_ITEM_ONE_MST, SAVE_LOGIN_USER_MST, SAVE_MAPPED_DATA, SAVE_MAPPING_OF_CS_OFFICERS_AND_ITEMS_LIST, SAVE_NINE_ITEM_SERVICE, SAVE_NO_OF_INDICATORS_DATA, SAVE_NODAL_OFFICER_AND_SERVICE_MAPPING, SAVE_ROLE_MST, SAVE_ROLE_SERVICE_MAP, SAVE_SCHEME_ITEM_MST, SAVE_SCHEME_MST, SAVE_SERVICE_DEPT_MAPPED_DATA, SAVE_SERVICE_MST, SAVE_SMS_MASTER, SAVE_TEN_ITEM_SERVICE, SAVE_UPLOAD_FILE_AT_DEPT_LOGIN, SAVE_UPLOADED_AADHAR_DATA, SAVE_USER_ROLE_MAPPING, SAVE_VALIDATED_BULK_BENEFICIARY_DATA, SAVE_VISION_MST, SAVE_VISION_MST1, SCHEME_COMBINED_PDF, SCHEME_ITEM_4_AND_5_PDF, SCHEME_PDF, SCHEME_SUMMARY_4_AND_5_PDF, SCHEME_SUMMARY_PDF, SEND_SMS, UPDATE_ADHAR_ACCOUNT_MST, UPDATE_ANNEXURE_MST, UPDATE_BILETERAL_ISSUES_ITEM_SIX_MST, UPDATE_BILL_BUDGET_MST, UPDATE_BILL_DDO_MST, UPDATE_BILL_DEPT_MST, UPDATE_BILL_DEPT_SCHEME_MST, UPDATE_BILL_HOA_MST, UPDATE_BILL_SCHEME_MST, UPDATE_COLOR_MST, UPDATE_CS_ACTIVITIES_DATA, UPDATE_CS_OFFICER_DETAILS, UPDATE_CSACTIVITY_MST, UPDATE_DEPT_OFFICER_DETAILS, UPDATE_EARLIER_MST, UPDATE_EDUCATIONAL_INSTITUTES_ITEM_SEVEN_MST, UPDATE_ITEM_FIVE_MST, UPDATE_ITEM_ONE_MST, UPDATE_LOGIN_USER_MST, UPDATE_NINE_ITEM_SERVICE, UPDATE_NO_OF_INDICATORS_DATA, UPDATE_ROLE_MST, UPDATE_SCHEME_ITEM_MST, UPDATE_SCHEME_MST, UPDATE_SERVICE_MST, UPDATE_SMS_MASTER, UPDATE_TEN_ITEM_SERVICE, UPDATE_VISION_MST, UPDATE_VISION_MST1, UPLOAD_EXCEL_AADHAR_DATA, UPLOAD_EXCEL_FILE, VALID_AADHAR_DATA, VALID_BENEFICIARY_DATA, VALIDATE_AADHAR_FILE_DATA, VALIDATE_BENEFICIARY_DATA, VIEW_ITEM_9_PDF, GET_COMPANY_TYPE_DATA, GET_SCHEME_ITEM_MST_IS_DYNAMIC_FALSE, ITEM_DETAIL_PDF, REVIEW_OF_FINANCIAL_POSITION_WITH_FPS, REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_A, REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_B, REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_C, REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_Cii, UPDATE_REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_A, UPDATE_REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_B, UPDATE_REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_C, GET_WHITE_PAPERS__DEPT_MAPPED_DATA, SAVE_WHITE_PAPERS__DEPT_MAPPED_DATA, GET_LATEST_LOGIN_DETAILS_REPORT, GET_ALL, SAVE_ITEM, ITEM_12_MAX_ID, GET_ALL_ITEM_CHANGE_HISTORY, GET_ITEM_CHANGE_HISTORY, getItem8iiALabels, saveItem8iiALabels, UPDATE_REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_A_Bulk, GET_EIGHT_II_B_C_DATA, GET_HEIGHT_II_B_C_DATA, SAVE_EIGHT_II_B_C_DATA, SAVE_HEADERS_EIGHT_II_B_C_DATA, GET_GCINFO_EXCEL, GET_GCINFO_PDF } from "./AjaxUrl";
import moment from "moment";


class masterService {
  //logout
  logout(refreshToken) {
    return axiosLoaderServices.post(LOGOUT, {}, { params: { "refreshToken": refreshToken } });
  }

  // change password
  changePassword(formData) {
    return axiosLoaderServices.post(CHANGE_PASSWORD, formData);
  }

  //Side Bar Menu Get Tiles
  getRoleMapTiles(userSerialNo) {
    return axiosLoaderServices.get(GET_TILES, { params: { userSerialNo: userSerialNo } })
  }


  // Role Master

  getRoleMaster() {
    return axiosLoaderServices.get(GET_ROLE_MST);
  }

  getRoleMaxId() {
    return axiosLoaderServices.get(GET_ROLE_MAX_ID);
  }
  getCSMaxId() {
    return axiosLoaderServices.get(GET_CS_MAX_ID);
  }
  SaveRoleMaster(formData) {
    return axiosLoaderServices.post(SAVE_ROLE_MST, formData);
  }
  UpdateRoleMaster(id, formData) {
    return axiosLoaderServices.put(UPDATE_ROLE_MST + id, formData);
  }
  DeleteRoleMaster(id) {
    return axiosLoaderServices.delete(DELETE_ROLE_MST + id);
  }

  getCSActvitiesMaster() {
    return axiosLoaderServices.get(GET_CSACTVITY_MST);
  }
  // getCSMaxId() {
  //   return axiosLoaderServices.get(GET_CS_MAX_ID);
  // }

  SaveCSACtivityMaster(formData) {
    return axiosLoaderServices.post(SAVE_CSACTIVITY_MST, formData);
  }
  UpdateCSACtivityMaster(id, formData) {
    return axiosLoaderServices.put(UPDATE_CSACTIVITY_MST + id, formData);
  }
  DeleteCSACtivityMaster(venueid) {
    return axiosLoaderServices.delete(DELETE_CSACTIVITY_MST, { params: { venueId: venueid } });
  }
  //
  getCSColoursMaster() {
    return axiosLoaderServices.get(GET_COLOR_MST);
  }
  getColoursMaxId() {
    return axiosLoaderServices.get(GET_COLOR_MAX_ID);
  }

  SaveCSColoursMaster(formData) {
    return axiosLoaderServices.post(SAVE_COLOR_MST, formData);
  }
  UpdateCSColoursMaster(id, formData) {
    return axiosLoaderServices.put(UPDATE_COLOR_MST + id, formData);
  }
  DeleteCSColoursMaster(colourId) {
    return axiosLoaderServices.delete(DELETE_COLOR_MST, { params: { colourId: colourId } });
  }


  // Service Master
  getserviceMaster() {
    return axiosLoaderServices.get(GET_SERVICE_MST);
  }
  getServiceMaxId() {
    return axiosLoaderServices.get(GET_SERVICE_MAX_ID);
  }
  getParentOptions() {
    return axiosLoaderServices.get(GET_PARENT_OPTIONS);
  }
  SaveServiceMaster(formData) {
    return axiosLoaderServices.post(SAVE_SERVICE_MST, formData);
  }
  UpdateServiceMaster(serviceId, formData) {
    return axiosLoaderServices.put(UPDATE_SERVICE_MST + serviceId, formData);
  }
  DeleteServiceMaster(serviceId) {
    return axiosLoaderServices.delete(DELETE_SERVICE_MST + serviceId);
  }
  // Bill DDO Master

  getBillDdoMaster() {
    return axiosLoaderServices.get(GET_BILL_DDO_MST);
  }
  SaveBillDdoMaster(formData) {
    return axiosLoaderServices.post(SAVE_BILL_DDO_MST, formData);
  }
  UpdateBillDdoMaster(snoDdo, formData) {
    return axiosLoaderServices.put(UPDATE_BILL_DDO_MST + snoDdo, formData);
  }
  DeleteBillDdoMaster(snoDdo) {
    return axiosLoaderServices.put(DELETE_BILL_DDO_MST + snoDdo);
  }


  // Bill Dept Master

  getBillDeptMaster() {
    return axiosLoaderServices.get(GET_BILL_DEPT_MST);
  }
  SaveBillDeptMaster(formData) {
    return axiosLoaderServices.post(SAVE_BILL_DEPT_MST, formData);
  }
  UpdateBillDeptMaster(deptCode, formData) {
    return axiosLoaderServices.put(UPDATE_BILL_DEPT_MST + deptCode, formData);
  }
  DeleteBillDeptMaster(deptCode) {
    return axiosLoaderServices.put(DELETE_BILL_DEPT_MST + deptCode);
  }

  // Bill Hoa Master

  getBillHoaMaster() {
    return axiosLoaderServices.get(GET_BILL_HOA_MST);
  }
  SaveBillHoaMaster(formData) {
    return axiosLoaderServices.post(SAVE_BILL_HOA_MST, formData);
  }
  UpdateBillHoaMaster(snoHoa, formData) {
    return axiosLoaderServices.put(UPDATE_BILL_HOA_MST + snoHoa, formData);
  }
  DeleteBillHoaMaster(id) {
    return axiosLoaderServices.delete(DELETE_BILL_HOA_MST + id);
  }

  //Login User Master

  getLoginUserMaster() {
    return axiosLoaderServices.get(GET_LOGIN_USER_MST);
  }
  SaveLoginUserMaster(formData) {
    return axiosLoaderServices.post(SAVE_LOGIN_USER_MST, formData);
  }
  UpdateLoginUserMaster(userSerialNo, formData) {
    return axiosLoaderServices.put(UPDATE_LOGIN_USER_MST + userSerialNo, formData);
  }
  DeleteLoginUserMaster(userSerialNo) {
    return axiosLoaderServices.delete(DELETE_LOGIN_USER_MST + userSerialNo);
  }

  // User Role Mapping
  getUserRoleMappingData(roleId) {
    return axiosLoaderServices.get(GET_USER_ROLE_MAP_LIST, { params: { roleId: roleId } })
  }
  getLoginUserMasterNotMapped(roleId) {
    return axiosLoaderServices.get(GET_LOGIN_USER_NOT_MAPPED_MST, { params: { roleId: roleId } })
  }
  saveUserRoleMapping(formData) {
    return axiosLoaderServices.post(SAVE_USER_ROLE_MAPPING, formData)
  }
  deleteUserRoleMapping(id) {
    return axiosLoaderServices.delete(DELETE_USR_ROLE_MAPPING + id)
  }
  // Role Service Map
  getMappedServices(id) {
    return axiosLoaderServices.get(GET_MAPPED_SERVICES_BY_ROLE + id)
  }
  getserviceMasterNotMapped(roleId) {
    return axiosLoaderServices.get(GET_SERVICE_MST_NOT_MAPPED, { params: { roleId: roleId } });
  }
  saveRoleServiceMap(formData) {
    return axiosLoaderServices.post(SAVE_ROLE_SERVICE_MAP, formData);
  }
  deleteRoleServiceMap(id) {
    return axiosLoaderServices.delete(DELETE_ROLE_SERVICE_MAP + id);
  }

  // Fin Year List
  getBillYearList() {
    return axiosLoaderServices.get(GET_BILL_YEAR_LIST);
  }

  // Downloading Files
  getFileToDownload(value) {
    return axiosLoaderServices.get(FILE_TO_DOWNLOAD + "/" + value, { responseType: 'blob' })
  }
  getNoOfFiles() {
    return axiosLoaderServices.get(GET_NO_OF_FILES)
  }
  getResetData() {
    return axiosLoaderServices.delete(GET_RESET_DATA)
  }
  getNextSeqValue() {
    return axiosLoaderServices.get(GET_NEXT_SEQ_VALUE)
  }
  uploadFile(formData) {
    return axiosLoaderServices.post(UPLOAD_EXCEL_FILE, formData, { responseType: 'blob' });
  }


  // PS DETAILS
  getPSList() {
    return axiosLoaderServices.get(GET_PS_LIST)
  }
  getPSMappingData(PSCode) {
    return axiosLoaderServices.get(GET_PS_MAPPING_LIST, { params: { psCode: PSCode } })
  }
  savePSMappedData(formData, selectedPS) {
    return axiosLoaderServices.post(SAVE_MAPPED_DATA, formData, { params: { selectedPS: selectedPS } })
  }



  // Item mst
  getMaxSchemeItemId() {
    return axiosLoaderServices.get(GET_SCHEME_MST_MAX_ID);
  }
  getSchemeItemMst() {
    return axiosLoaderServices.get(GET_SCHEME_ITEM_MST);
  }
  getSchemeItemMstIsDynamicFalse() {
    return axiosLoaderServices.get(GET_SCHEME_ITEM_MST_IS_DYNAMIC_FALSE);
  }
  SaveSchemeItemMst(formData) {
    return axiosLoaderServices.post(SAVE_SCHEME_ITEM_MST, formData);
  }
  UpdateSchemeItemMst(id, formData) {
    return axiosLoaderServices.put(UPDATE_SCHEME_ITEM_MST + id, formData);
  }
  DeleteSchemeItemMst(id) {
    return axiosLoaderServices.delete(DELETE_SCHEME_MST_MST + id);
  }

  // Scheme mst

  getSchemeMaster(item, dept) {
    return axiosLoaderServices.get(GET_SCHEME_MST, { params: { item: item, dept: dept } });
  }
  // getSchemeMasterByCode(item, dept) {
  //   return axiosLoaderServices.get(GET_SCHEME_MST ,{ params: { item: item, dept: dept } });
  // }
  getSchemeMaxId() {
    return axiosLoaderServices.get(GET_SCHEME_MAX_ID);
  }
  getEarlierMaxIdMst() {
    return axiosLoaderServices.get(GET_EARLIER_MAX_ID);
  }
  getVisionMaxIdMst() {
    return axiosLoaderServices.get(GET_VISION_MAX_ID);
  }
  getAnnexureMaxIdMst() {
    return axiosLoaderServices.get(GET_ANNEXURE_MAX_ID);
  }
  saveSchemeMaster(formData) {
    return axiosLoaderServices.post(SAVE_SCHEME_MST, formData);
  }
  saveCSDA(formData) {
    return axiosLoaderServices.post(SAVE_CSDA, formData);
  }
  saveEarlierMaster(formData) {
    return axiosLoaderServices.post(SAVE_EARLIER_MST, formData);
  }
  saveVisionMaster(formData) {
    return axiosLoaderServices.post(SAVE_VISION_MST, formData);
  }
  saveAnnexureMaster(formData) {
    return axiosLoaderServices.post(SAVE_ANNEXURE_MST, formData);
  }
  updateAnnexureMaster(id, formData) {
    return axiosLoaderServices.put(UPDATE_ANNEXURE_MST + id, formData);
  }
  updateSchemeMaster(id, formData) {
    return axiosLoaderServices.put(UPDATE_SCHEME_MST + id, formData);
  }
  updateEarlierSchemeMaster(id, formData) {
    return axiosLoaderServices.put(UPDATE_EARLIER_MST + id, formData);
  }
  updateVisionSchemeMaster(id, formData) {
    return axiosLoaderServices.put(UPDATE_VISION_MST + id, formData);
  }
  deleteSchemeMaster(id) {
    return axiosLoaderServices.delete(DELETE_SCHEME_MST + id);
  }
  DeleteEarlierMaster(id) {
    return axiosLoaderServices.delete(DELETE_EARLIER_MST + id);
  }
  DeleteAnnexureMaster(id) {
    return axiosLoaderServices.delete(DELETE_ANNEXURE_MST + id);
  }

  getUpdatedHistoryDetails(csTxnId, activity) {
    return axiosLoaderServices.get(GET_UPDATED_HISTORY, { params: { csTxnId: csTxnId, activity: activity } });
  }

  getDeptListMaster() {
    return axiosLoaderServices.get(GET_DEPTLIST_MST)
  }
  getAnnexureListMst() {
    return axiosLoaderServices.get(GET_ANEXLIST_MST)
  }
  getWhitePapersList(deptId) {
    return axiosLoaderServices.get(GET_WHITE_PAPERS_LIST, { params: { deptId: deptId, } })
  }
  getDeptListByDeptHierarchy() {
    return axiosLoaderServices.get(GET_DEPTLIST_DEPT_HIERARCHY)
  }
  // Update Dept Officer Details Master

  updateDeptOfficerDetails(formData, deptId) {
    return axiosLoaderServices.put(UPDATE_DEPT_OFFICER_DETAILS + deptId, formData);
  }

  getDeptListMasterByCode(deptCode) {
    return axiosLoaderServices.get(GET_DEPTLIST_MST + `/${deptCode}`)
  }
  getPdfSchemeItems() {
    return axiosLoaderServices.get(GET_PDF_SCHEME_ITEMS);
  }
  getEarlierMstData() {
    return axiosLoaderServices.get(GET_EARLIER_MST_DATA);
  }
  getVisionMasterDataAll(deptId) {
    return axiosLoaderServices.get(GET_VISIONALL_MST_DATA, { params: { deptId: deptId } });
  }
  getAnnexureMasterData() {
    return axiosLoaderServices.get(GET_ANNEXURE_MST_DATA);
  }
  downloandSchemePdf(url) {
    return axiosLoaderServices.get(SCHEME_PDF + url, { responseType: 'blob' });
  }
  downloandSchemeDetailPdf(url) {
    return axiosLoaderServices.get(ITEM_DETAIL_PDF + url, { responseType: 'blob' });
  }
  viewSchemeSummaryPdf(key) {
    return axiosLoaderServices.get(SCHEME_SUMMARY_PDF + `?scheme=${key}`, { responseType: 'blob' });
  }
  viewSchemeCombinedPdf(key) {
    return axiosLoaderServices.get(SCHEME_COMBINED_PDF + `?scheme=${key}`, { responseType: 'blob' });
  }

  viewSchemeSummary4and5Pdf(key) {
    return axiosLoaderServices.get(SCHEME_SUMMARY_4_AND_5_PDF + `?scheme=${key}`, { responseType: 'blob' });
  }
  viewSchemeItem4and5Pdf(key) {
    return axiosLoaderServices.get(SCHEME_ITEM_4_AND_5_PDF + `?scheme=${key}`, { responseType: 'blob' });
  }

  // Super set
  getSuperSetToken(dashBoardId) {
    return axiosLoaderServices.get(GET_SUPERSET_TOKEN + dashBoardId);
  }

  //PSSummaryReport
  getPSDataForReport(key) {
    return axiosLoaderServices.get(GET_PS_DATA_FOR_REPORT + `?scheme=${key}`);
  }
  getPSSummaryDataForReport(key) {
    return axiosLoaderServices.get(GET_PS_SUMMARY_DATA_FOR_REPORT + `?scheme=${key}`);
  }
  getPSDetailsDataForReport(scheme, cmo, status) {
    return axiosLoaderServices.get(GET_PS_DETAILS_DATA_FOR_REPORT + `?scheme=${scheme}&cmo=${cmo}&status=${status}`);
  }
  getPSDetailsDataForReportByScheme(scheme, status) {
    return axiosLoaderServices.get(GET_PS_DETAILS_DATA_FOR_REPORT + `ByScheme?scheme=${scheme}&status=${status}`);
  }
  getPSDetailsDataForReportByCmo(scheme, cmo, status) {
    return axiosLoaderServices.get(GET_PS_DETAILS_DATA_FOR_REPORT + `ByCmo?scheme=${scheme}&status=${status}&cmo=${cmo}`);
  }
  getPSDetailsDataForReportByDept(scheme, deptId, status) {
    return axiosLoaderServices.get(GET_PS_DETAILS_DATA_FOR_REPORT + `ByDept?scheme=${scheme}&status=${status}&dept=${deptId}`);
  }
  getPSWiseDetailsByScheme(scheme) {
    return axiosLoaderServices.get(GET_PS_WISE_DETAILS + `?scheme=${scheme}`);
  }
  get3SchemeSummary() {
    return axiosLoaderServices.get(GET_SCHEME_3_SUMMARY);
  }
  getScheme3ReportByScheme(status) {
    return axiosLoaderServices.get(GET_SCHEME_3_DETAILS + `?status=${status}`);
  }
  getScheme3ReportByCmo(cmo, status) {
    return axiosLoaderServices.get(GET_SCHEME_3_DETAILS + `AndCmo?status=${status}&cmo=${cmo}`);
  }
  getScheme3ReportByDept(deptId, status) {
    return axiosLoaderServices.get(GET_SCHEME_3_DETAILS + `AndDept?status=${status}&dept=${deptId}`);
  }
  getScheme3ReportBySchemeAndSchemNameStatus(status) {
    return axiosLoaderServices.get(GET_SCHEME_3_DETAILS_BY_SCHEME_NAME + `?schemeNameStatus=${status}`);
  }
  getScheme3ReportByCmoAndSchemNameStatus(cmo, status) {
    return axiosLoaderServices.get(GET_SCHEME_3_DETAILS_BY_SCHEME_NAME + `AndCmo?schemeNameStatus=${status}&cmo=${cmo}`);
  }
  getScheme3ReportByDeptAndSchemNameStatus(deptId, status) {
    return axiosLoaderServices.get(GET_SCHEME_3_DETAILS_BY_SCHEME_NAME + `AndDept?schemeNameStatus=${status}&dept=${deptId}`);
  }

  //Key Clock User Creation
  keyClockCreateUser(formData) {
    return axiosLoaderServices.post(KEY_CLOCK_CREATE_USER, formData)
  }
  keyClockResetPassword(userName) {
    return axiosLoaderServices.post(KEY_CLOCK_RESET_PASSWORD, {}, { params: { userName: userName } })
  }

  SaveForgotpasswordverification(formData) {
    let forgotLoginAxios = axios.create();
    return forgotLoginAxios.post(SAVE_FORGET_PASSWORD_VERIFICATION, formData);
  }

  // Update Dept Officer Details Master

  getRolesforUpdateCsOfficerUpdateDetails() {
    return axiosLoaderServices.get(GET_ROLES_FOR_UPDATE_OFFICER_DETAILS);
  }

  getCsOfficerDetailsList(roleId) {
    return axiosLoaderServices.get(GET_CS_OFFICER_DETAILS_LIST, { params: { roleId: roleId } });
  }

  updateCsOfficerDetails(formData, userSerialNo) {
    return axiosLoaderServices.put(UPDATE_CS_OFFICER_DETAILS + userSerialNo, formData);
  }

  // Mapping of CS Office And Items
  getCsOfficersList() {
    return axiosLoaderServices.get(GET_CS_OFFICERS_LIST);
  }
  getMappingofCsOfficersAndItemsList(userSerialNo) {
    return axiosLoaderServices.get(GET_MAPPING_OF_CS_OFFICERS_AND_ITEMS_LIST, { params: { userSerialNo: userSerialNo } });
  }

  saveMappingofCsOfficersAndItemsList(formData, selectedItem) {
    return axiosLoaderServices.post(SAVE_MAPPING_OF_CS_OFFICERS_AND_ITEMS_LIST, formData, { params: { selectedItem: selectedItem } })
  }

  //Upload File at Department Login

  getAllItemsForUploadFileDept() {
    return axiosLoaderServices.get(GET_ALL_ITEMS_FOR_UPLOAD_FILE_DEPT);
  }

  saveUploadFileAtDeptLogin(formData) {
    return axiosLoaderServices.post(SAVE_UPLOAD_FILE_AT_DEPT_LOGIN, formData)
  }

  // Upload Document Reports

  getUploadFileData() {
    return axiosLoaderServices.get(GET_UPLOAD_FILE_DATA);
  }

  getAttachmentsData(fileName) {
    return axiosLoaderServices.get(fileName, { responseType: 'blob' });

  }

  get4SchemeSummary() {
    return axiosLoaderServices.get(GET_SCHEME_4_SUMMARY);
  }
  getScheme4ReportByScheme(status) {
    return axiosLoaderServices.get(GET_SCHEME_4_DETAILS + `?status=${status}`);
  }
  getScheme4ReportByCmo(cmo, status) {
    return axiosLoaderServices.get(GET_SCHEME_4_DETAILS + `AndCmo?status=${status}&cmo=${cmo}`);
  }
  getScheme4ReportByDept(deptId, status) {
    return axiosLoaderServices.get(GET_SCHEME_4_DETAILS + `AndDept?status=${status}&dept=${deptId}`);
  }

  // Follow-up action on Bilateral Issues with Telangana  Report
  getBileteralIssuesList() {
    return axiosLoaderServices.get(GET_BI_LITERAL_ISSUES_LIST);
  }

  getVisionDataList() {
    return axiosLoaderServices.get(GET_VISION_DATA_LIST);
  }

  // Follow-up action on Bilateral Issues with Telangana  Master

  getBileratalIssuesItemSixMst() {
    return axiosLoaderServices.get(GET_BILETERAL_ISSUES_ITEM_SIX_MST);
  }

  saveBileratalIssuesItemSixMst(formData) {
    return axiosLoaderServices.post(SAVE_BILETERAL_ISSUES_ITEM_SIX_MST, formData);
  }

  updateBileratalIssuesItemSixMst(csTxId, formData) {
    return axiosLoaderServices.put(UPDATE_BILETERAL_ISSUES_ITEM_SIX_MST + csTxId, formData);
  }

  deleteBileratalIssuesItemSixMst(csTxId) {
    return axiosLoaderServices.delete(DELETE_BILETERAL_ISSUES_ITEM_SIX_MST + csTxId);
  }

  //
  get5SchemeSummary() {
    return axiosLoaderServices.get(GET_SCHEME_5_SUMMARY);
  }
  getScheme5ReportByScheme(status) {
    return axiosLoaderServices.get(GET_SCHEME_5_DETAILS + `?status=${status}`);
  }
  getScheme5ReportByCmo(cmo, status) {
    return axiosLoaderServices.get(GET_SCHEME_5_DETAILS + `AndCmo?status=${status}&cmo=${cmo}`);
  }
  getScheme5ReportByDept(deptId, status) {
    return axiosLoaderServices.get(GET_SCHEME_5_DETAILS + `AndDept?status=${status}&dept=${deptId}`);
  }

  //Item 7
  getItem7Names() {
    return axiosLoaderServices.get(GET_ITEM_7_NAMES);
  }
  getItem7Summary(key) {
    return axiosLoaderServices.get(GET_ITEM_7_SUMMARY + `?scheme=${key}`);
  }
  getItem7DetailsForReportByScheme(scheme, status) {
    return axiosLoaderServices.get(GET_ITEM_7_DETAILS + `ByScheme?scheme=${scheme}&status=${status}`);
  }
  getItem7DetailsForReportByDept(scheme, scheme1, status) {
    return axiosLoaderServices.get(GET_ITEM_7_DETAILS + `BySchemeAndDept?scheme=${scheme}&status=${status}&scheme1=${scheme1}`);
  }


  // Item7 master (Educational Institutes)

  getStatusMstByItemIdSeven(ItemId) {
    return axiosLoaderServices.get(GET_STATUS_BY_ITEM_SEVEN_MST, { params: { ItemId: ItemId } });
  }
  getEducationalInstitItemSevenMst() {
    return axiosLoaderServices.get(GET_EDUCATIONAL_INSTITUTES_ITEM_SEVEN_MST);
  }

  saveEducationalInstitItemSevenMst(formData) {
    return axiosLoaderServices.post(SAVE_EDUCATIONAL_INSTITUTES_ITEM_SEVEN_MST, formData);
  }

  updateEducationalInstitItemSevenMst(csTxId, formData) {
    return axiosLoaderServices.put(UPDATE_EDUCATIONAL_INSTITUTES_ITEM_SEVEN_MST + csTxId, formData);
  }

  deleteEducationalInstitItemSevenMst(csTxId) {
    return axiosLoaderServices.delete(DELETE_EDUCATIONAL_INSTITUTES_ITEM_SEVEN_MST + csTxId);
  }


  //item 5
  getItemFiveMaxIdMst() {
    return axiosLoaderServices.get(GET_ITEM_FIVE_MAX_ID);
  }

  savItemFiveMaster(formData) {
    return axiosLoaderServices.post(SAVE_ITEM_FIVE_MST, formData);
  }

  updateItemFiveMaster(id, formData) {
    return axiosLoaderServices.put(UPDATE_ITEM_FIVE_MST + id, formData);
  }

  DeleteItemFiveMaster(id) {
    return axiosLoaderServices.delete(DELETE_ITEM_FIVE_MST + id);
  }

  getItemFiveMstData() {
    return axiosLoaderServices.get(GET_ITEM_FIVE_MST_DATA);
  }

  //Item One Mst

  getItemOneMst() {
    return axiosLoaderServices.get(GET_ITEM_ONE_MST);
  }

  getItemNameDropDown() {
    return axiosLoaderServices.get(GET_ITEM_NAME_DROP_DOWN);
  }
  getItemNameDropDownWithDeptId(deptId) {
    return axiosLoaderServices.get(GET_ITEM_NAME_DROP_DOWN_WITH_DEPT_ID, { params: { deptId: deptId } });
  }

  getMaxNoOfItem(itemId) {
    return axiosLoaderServices.get(GET_MAX_NO_OF_ITEM, { params: { itemId: itemId } });
  }

  saveItemOneMaster(formData) {
    return axiosLoaderServices.post(SAVE_ITEM_ONE_MST, formData);
  }

  updateItemOneMaster(id, formData) {
    return axiosLoaderServices.put(UPDATE_ITEM_ONE_MST + id, formData);
  }

  ///
  getValidationCheckDeptIdItemIds(deptId) {
    return axiosLoaderServices.get(GET_VALIDATION_CHECK_DEPT_ID_ITEM_IDS, { params: { deptId: deptId } });
  }
  getUniqueItemSlNoandItemIdDData(deptId) {
    return axiosLoaderServices.get(GET_UNIQUE_ITEM_SL_NO_AND_ITEM_ID_DATA, { params: { deptId: deptId } });
  }


  getNoOfIndicatorsData(itemSlNo, dept) {
    return axiosLoaderServices.get(GET_NO_OF_INDICATORS_DATA, { params: { itemSlNo: itemSlNo, deptId: dept } });
  }
  saveVisionMaster1(formData) {
    return axiosLoaderServices.post(SAVE_VISION_MST1, formData);
  }
  saveNoOfIndicatorsData(formData) {
    return axiosLoaderServices.post(SAVE_NO_OF_INDICATORS_DATA, formData);
  }
  updateNoOfIndicatorsData(itemSlNo, formData) {
    return axiosLoaderServices.put(UPDATE_NO_OF_INDICATORS_DATA + itemSlNo, formData);
  }
  updateVisionSchemeMaster1(id, formData) {
    return axiosLoaderServices.put(UPDATE_VISION_MST1 + id, formData);
  }


  deleteItemOneVisionMaster(csTxId) {
    return axiosLoaderServices.delete(DELETE_ITEM_ONE_VISION_MST + csTxId);
  }

  ///
  getItem1Summary(key) {
    return axiosLoaderServices.get(GET_ITEM_1_SUMMARY + `?scheme=${key}`);
  }

  viewItemOneSummaryPdf() {
    return axiosLoaderServices.get(GET_ITEM_1_PDF, { responseType: 'blob' });
  }
  viewItemOneDetailsPdf() {
    return axiosLoaderServices.get(GET_ITEM_1_DETAILS, { responseType: 'blob' });
  }

  viewItemSevenSummaryPdf(key) {
    return axiosLoaderServices.get(GET_ITEM_7_SUMMARY_PDF + `?scheme=${key}`, { responseType: 'blob' });
  }

  viewItemSevenDetailsPdf(key) {
    return axiosLoaderServices.get(GET_ITEM_7_DETAILS_PDF + `?scheme=${key}`, { responseType: 'blob' });
  }
  //Item 6
  getItem6Names() {
    return axiosLoaderServices.get(GET_ITEM_6_NAMES);
  }
  getItem6Summary(key) {
    return axiosLoaderServices.get(GET_ITEM_6_SUMMARY + `?scheme=${key}`);
  }

  getItem6DetailsByStatus(code, status) {
    return axiosLoaderServices.get(GET_ITEM_6_DETAILS + `?scheme=${code}&status=${status}`);
  }
  getItem6DetailsByStatusAndCmo(code, cmo, status) {
    return axiosLoaderServices.get(GET_ITEM_6_DETAILS_BY_CMO + `?scheme=${code}&status=${status}&cmo=${cmo}`);
  }
  getItem6DetailsByStatusAndDept(code, deptId, status) {
    return axiosLoaderServices.get(GET_ITEM_6_DETAILS_BY_DEPT + `?scheme=${code}&status=${status}&dept=${deptId}`);
  }
  viewItem6SummaryPdf(key) {
    return axiosLoaderServices.get(GET_ITEM_6_SUMMARY_PDF + `?scheme=${key}`, { responseType: 'blob' });
  }

  viewItem6DetailsPdf(key) {
    return axiosLoaderServices.get(GET_ITEM_6_DETAILS_PDF + `?scheme=${key}`, { responseType: 'blob' });
  }

  // Item 9 Mst

  getNineItemTableTypes() {
    return axiosLoaderServices.get(GET_NINE_ITEM_TABLE_TYPES);
  }
  getNineProjectTypes() {
    return axiosLoaderServices.get(GET_NINE_PROJECT_TYPES);
  }
  getItemNineTotalData(deptId, itemId) {
    return axiosLoaderServices.get(GET_ITEM_NINE_TOTAL_DATA, { params: { deptId: deptId, itemId: itemId } });
  }
  getMaxNoOfSubItemIdForNine(deptId, itemId) {
    return axiosLoaderServices.get(GET_MAX_NO_OF_SUB_ITEM_ID_FOR_NINE, { params: { deptId: deptId, itemId: itemId } });
  }
  saveNineItemService(formData) {
    return axiosLoaderServices.post(SAVE_NINE_ITEM_SERVICE, formData);
  }

  updateNineItemService(id, formData) {
    return axiosLoaderServices.put(UPDATE_NINE_ITEM_SERVICE, formData, { params: { csTxnId: id } });
  }

  viewItemNinePdf() {
    return axiosLoaderServices.get(VIEW_ITEM_9_PDF, { responseType: 'blob' });
  }


  // Item 10 Mst

  getTenItemTypes() {
    return axiosLoaderServices.get(GET_TEN_ITEM_TYPES);
  }
  getCompanyTypeData() {
    return axiosLoaderServices.get(GET_COMPANY_TYPE_DATA);
  }

  getItemTenTotalData(deptId, itemId) {
    return axiosLoaderServices.get(GET_ITEM_TEN_TOTAL_DATA, { params: { deptId: deptId, itemId: itemId } });
  }

  getItemTenSize() {
    return axiosLoaderServices.get(GET_ITEM_TEN_SIZE);
  }
  getItemTenCategory(itemId) {
    return axiosLoaderServices.get(GET_ITEM_TEN_CATEGORY, { params: { itemId: itemId } });
  }
  getItemTenDistrictData() {
    return axiosLoaderServices.get(GET_ITEM_TEN_DISTRICT);
  }
  getMaxNoOfSubItemIdForTen(deptId, itemId) {
    return axiosLoaderServices.get(GET_MAX_NO_OF_SUB_ITEM_ID_FOR_TEN, { params: { deptId: deptId, itemId: itemId } });
  }
  saveTenItemService(formData) {
    return axiosLoaderServices.post(SAVE_TEN_ITEM_SERVICE, formData);
  }

  updateTenItemService(id, formData) {
    return axiosLoaderServices.put(UPDATE_TEN_ITEM_SERVICE, formData, { params: { csTxnId: id } });
  }
  // getItemNameBySchemeName(name) {
  //   return axiosLoaderServices.get(GET_ITEM_NAME_BY_ITEM_ID + `?name=${name}`);
  // }


  //all report calls
  getItemDetails(formData) {
    return axiosLoaderServices.post(GET_ITEM_DETAILS, formData);
  }
  getItemNameBySchemeName(name) {
    return axiosLoaderServices.get(GET_ITEM_NAME_BY_ITEM_ID + `?name=${name}`);
  }
  getItem8iFields() {
    return axiosLoaderServices.get(GET_ITEM_8_FIELDS);
  }
  savetem8iData(formData) {
    return axiosLoaderServices.post(GET_ITEM_8_SAVE, formData);
  }
  updatetem8iData(code, formData) {
    return axiosLoaderServices.put(GET_ITEM_8_UPDATE + `?csTxnId=${code}`, formData);
  }
  getSecDept() {
    return axiosLoaderServices.get(GET_SEC_DEPT);
  }
  getHodBySec(code) {
    return axiosLoaderServices.get(GET_HOD_DEPT + `?deptId=${code}`);
  }
  getItem8MainData() {
    return axiosLoaderServices.get(GET_TYPE_EIGHT_MAIN_DATA);
  }
  getTypeBCDataByTxnId(code) {
    return axiosLoaderServices.get(GET_TYPE_EIGHT_BC_DATA_BY_TXN_ID + `?csTxnId=${code}`);
  }
  getEightMaxSerialNo(deptId, itemId) {
    return axiosLoaderServices.get(GET_TYPE_EIGHT_MAX_ID);
  }

  getItem10Pdf() {
    return axiosLoaderServices.get(GET_ITEM_10_DETAILS_PDF, { responseType: 'blob' });
  }
  getCombinedPdf(deptCode) {
    return axiosLoaderServices.get(GET_COMBINED_DETAILS_PDF + `?deptCode=${deptCode}`, { responseType: 'blob' });
  }



  getItem8ReportPdfGeneration() {
    return axiosLoaderServices.get(GET_ITEM8_REPORT_PDF_GEN, { responseType: 'blob' });
  }
  getItem13ReportPdfGeneration() {
    return axiosLoaderServices.get(GET_ITEM_13_REPORT_PDF_GEN, { responseType: 'blob' });
  }

  getTemplateBySenderType(values) {
    return axiosLoaderServices.get(GET_TEMPLATE_BY_SENDER + `?senderType=${values.senderType}`);
  }
  sendSms(formData) {
    return axiosLoaderServices.post(SEND_SMS, formData);
  }

  getItemSummarySecWisePdf(itemName) {
    return axiosLoaderServices.get(GET_ALL_ITEM_SEC_SUMMARY_PDF + `?itemName=${itemName}`, { responseType: 'blob' });
  }

  get2SecWiseSummaryPdf(scheme) {
    return axiosLoaderServices.get(GET_ITEM2_SEC_WISE_SUMMARY_PDF + `?scheme=${scheme}`, { responseType: 'blob' });
  }
  get13SecWiseSummaryPdf(scheme) {
    return axiosLoaderServices.get(GET_ITEM13_SEC_WISE_SUMMARY_PDF + `?scheme=${scheme}`, { responseType: 'blob' });
  }
  getItem6SummarySecWisePdf(scheme) {
    return axiosLoaderServices.get(GET_ITEM_6_SUMMARY_SEC_WISE_PDF + `?scheme=${scheme}`, { responseType: 'blob' });
  }
  getItem9SummarySecWise(itemName) {
    return axiosLoaderServices.get(GET_ITEM_9_SUMMARY_SEC_WISE + `?itemName=${itemName}`);
  }

  getCSActivitiesData(activityFromDate, activityToDate) {
    return axiosLoaderServices.get(GET_CS_ACTIVITIES_DATA, { params: { activityFromDate: activityFromDate, activityToDate: activityToDate === null ? 'null' : activityToDate } })
  }
  updateCSActivitiesData(id, formData) {
    return axiosLoaderServices.put(UPDATE_CS_ACTIVITIES_DATA + id, formData)
  }
  deleteCSActivitiesData(id) {
    return axiosLoaderServices.delete(DELETE_CS_ACTIVITIES_DATA + id)
  }
  getCSActivitiesDataPrint(activityFromDate, activityToDate) {
    return axiosLoaderServices.get(GET_CS_ACTIVITIES_DATA_PRINT + `?activityFromDate=${activityFromDate}&activityToDate=${activityToDate}`, { responseType: 'blob' })
  }
  getMstServices() {
    return axiosLoaderServices.get(GET_MST_SERVICES)
  }
  getDepartments(serviceId) {
    return axiosLoaderServices.get(GET_DEPARTMENTS, { params: { serviceId: serviceId } })
  }
  saveServiceDeptMappedData(formData, serviceId) {
    return axiosLoaderServices.post(SAVE_SERVICE_DEPT_MAPPED_DATA, formData, { params: { serviceId: serviceId } })
  }

  getServicesForNodalOfficers(userSerialNo) {
    return axiosLoaderServices.get(GET_NODAL_OFFICER_AND_SERVICE_MAPPING, { params: { userSerialNo: userSerialNo } })
  }
  saveServicesForNodalOfficers(formData, userSerialNo) {
    return axiosLoaderServices.post(SAVE_NODAL_OFFICER_AND_SERVICE_MAPPING, formData, { params: { userSerialNo: userSerialNo } })
  }

  // White Paper Item 4 MSt Data 

  getwhitePaperMstData() {
    return axiosLoaderServices.get(GET_WHITE_PAPER_MST_DATA);
  }
  getwhitePaperMstMaxId() {
    return axiosLoaderServices.get(GET_WHITE_PAPER_MST_MAX_ID);
  }
  SavewhitePaperMstMasterData(formData) {
    return axiosLoaderServices.post(SAVE_WHITE_PAPER_MST_DATA, formData);
  }
  UpdatewhitePaperMstMasterData(id, formData) {
    return axiosLoaderServices.put(UPDATE_WHITE_PAPER_MST_DATA + id, formData);
  }
  DeletewhitePaperMstMasterData(id) {
    return axiosLoaderServices.delete(DELETE_WHITE_PAPER_MST_DATA + id);
  }

  getCSActivitiesColors() {
    return axiosLoaderServices.get(GET_CS_ACTIVITIES_COLORS)
  }
  getCSActivitiesVenues() {
    return axiosLoaderServices.get(GET_CS_ACTIVITIES_VENUES)
  }

  getReviewOfFinancialPositionWithFps() {
    return axiosLoaderServices.get(REVIEW_OF_FINANCIAL_POSITION_WITH_FPS)
  }

  getItem8iiALabels() {
    return axiosLoaderServices.get(getItem8iiALabels)
  }
  saveItem8iiALabels(current, previous) {
    return axiosLoaderServices.get(saveItem8iiALabels, { params: { current, previous } })
  }


  getReviewOfFinancialPositionWithFpsDetails_A(deptId) {
    return axiosLoaderServices.get(REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_A, { params: { deptId } })
  }
  getReviewOfFinancialPositionWithFpsDetails_B() {
    return axiosLoaderServices.get(REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_B)
  }

  getReviewOfFinancialPositionWithFpsDetailsFor_C() {
    return axiosLoaderServices.get(REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_C)
  }
  getReviewOfFinancialPositionWithFpsDetailsFor_C_ii(categoryId) {
    return axiosLoaderServices.get(REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_Cii, { params: { categoryId: categoryId } })
  }

  updateReviewOfFinancialPositionWithFpsDetailsFor_A(id, formData) {
    return axiosLoaderServices.put(UPDATE_REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_A + id, formData)
  }
  updateReviewOfFinancialPositionWithFpsDetailsFor_A_Bulk(formData) {
    return axiosLoaderServices.put(UPDATE_REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_A_Bulk, formData)
  }

  updateReviewOfFinancialPositionWithFpsDetailsFor_B(id, formData) {
    return axiosLoaderServices.put(UPDATE_REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_B + id, formData)
  }
  updateReviewOfFinancialPositionWithFpsDetailsFor_C(id, formData) {
    return axiosLoaderServices.put(UPDATE_REVIEW_OF_FINANCIAL_POSITION_WITH_FPS_Details_C + id, formData)
  }
  getWhitePapersAndDepartmentMapping(whitePaperId) {
    return axiosLoaderServices.get(GET_WHITE_PAPERS__DEPT_MAPPED_DATA, { params: { whitePaperId: whitePaperId } })
  }
  saveWhitePapersAndDepartmentMapping(formData, whitePaperId) {
    return axiosLoaderServices.post(SAVE_WHITE_PAPERS__DEPT_MAPPED_DATA, formData, { params: { whitePaperId: whitePaperId } })
  }
  getLatestLoginDetailsReport() {
    return axiosLoaderServices.get(GET_LATEST_LOGIN_DETAILS_REPORT)
  }
  getAll(itemName) {
    return axiosLoaderServices.get(GET_ALL, { params: { itemName: itemName } })
  }
  saveItem(formData) {
    return axiosLoaderServices.post(SAVE_ITEM, formData)
  }
  item12MaxId(itemId) {
    return axiosLoaderServices.get(ITEM_12_MAX_ID, { params: { itemId: itemId } })
  }
  getAllItemChangeHistory(fromDate, toDate) {
    return axiosLoaderServices.get(GET_ALL_ITEM_CHANGE_HISTORY, { params: { fromDate, toDate } })
  }
  getItemChangeHistory(itemName, historyDeptCode, fromDate, toDate) {
    return axiosLoaderServices.get(GET_ITEM_CHANGE_HISTORY, { params: { itemName: itemName, historyDeptCode: historyDeptCode, fromDate: fromDate, toDate: toDate } })
  }
  getDataForEightIIBC(itemName) {
    return axiosLoaderServices.get(GET_EIGHT_II_B_C_DATA, { params: { itemName: itemName } })
  }
  getHeadersForEightIIBC() {
    return axiosLoaderServices.get(GET_HEIGHT_II_B_C_DATA)
  }
  saveDataForEightIIBC(formData, itemName) {
    return axiosLoaderServices.post(SAVE_EIGHT_II_B_C_DATA, formData, { params: { itemName: itemName } })
  }
  saveHeadersBC(formData) {
    return axiosLoaderServices.post(SAVE_HEADERS_EIGHT_II_B_C_DATA, formData)
  }
  getExcel(type) {
    return axiosLoaderServices.get(GET_GCINFO_EXCEL, { params: { type: type }, responseType: "blob" })
  }
  getPdf(type) {
    return axiosLoaderServices.get(GET_GCINFO_PDF, { params: { type: type }, responseType: "blob" })
  }
}
export default new masterService();