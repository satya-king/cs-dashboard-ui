import axiosLoaderServices from "./axiosLoaderServices";
import axios from "axios";
import { FILE_URL } from "../../Components/utils/URL/UIURLS";
import { BENEFICIARY_DATA_UPLOAD_STATUS, BENEFICIARY_DATA_VALIDATED_STATUS, BILL_GENERATED_DETAILS, BILL_GENERATION, BILL_PUSH_TO_CFMS, BILL_PUSH_TO_CFMS_PD, BILL_SCHEMES, DELETE_ADHAR_ACCOUNT_MST, DELETE_BENEFICIARY_DATA, DELETE_BILL_BUDGET_MST, DELETE_BILL_DDO_MST, DELETE_BILL_DEPT_MST, DELETE_BILL_DEPT_SCHEME_MST, DELETE_BILL_HOA_MST, DELETE_BILL_SCHEME_MST, DELETE_EXCELE_UPLOAD_BULK_BENEFICIARY_DATA, DELETE_LOGIN_USER_MST, DELETE_ROLE_MST, DELETE_ROLE_SERVICE_MAP, DELETE_SERVICE_MST, DELETE_SMS_MASTER, DELETE_TEMP_AADHAR_DATA, DELETE_USR_ROLE_MAPPING, EXCEL_UPLOAD_BULK_BENEFICIARY_DATA, FILE_TO_DOWNLOAD, GET_AADHAR_DETAILS_UPLOADED_STATUS, GET_AADHAR_DETAILS_VALIDATED_STATUS, GET_ACCOUNT_BANK_NAME, GET_ACCOUNT_NO, GET_ADHAR_ACCOUNT_INFO, GET_ADHAR_ACCOUNT_MST, GET_BILL_BUDGET_MST, GET_BILL_DDO_MST, GET_BILL_DEPT_MST, GET_BILL_DEPT_SCHEME_MST, GET_BILL_HOA_MST, GET_BILL_SCHEME_MST, GET_BILL_YEAR_LIST, GET_DEPT_DATA_FOR_BANK_PAY_FILE_GEN, GET_FILE_DOWNLOAD_FOR_BANK_PAY_ADHAR_FILE_GEN, GET_FILE_NAME, GET_IFSC_CODE, GET_LATESTS_TILES, GET_LOGIN_USER_ID_LIST, GET_LOGIN_USER_MST, GET_LOGIN_USER_NOT_MAPPED_MST, GET_MAPPED_SERVICES_BY_ROLE, GET_MESSAGE, GET_MSG, GET_NEXT_SEQ_VALUE, GET_NO_OF_FILES, GET_NO_OF_FILES_AFTER_INSERT, GET_NO_OF_FILES_FOR_BANK_PAY_ADHAR_FILE_GEN, GET_NOT_MAPPED_SERVICES_BY_ROLE, GET_PARENT_OPTIONS, GET_RESET_DATA, GET_ROLE_MAX_ID, GET_ROLE_MST, GET_SCHEME_DATA_FOR_BANK_PAY_FILE_GEN, GET_SCHEMES_FROM_WITH_ACT_RELATED, GET_SERVICE_MAX_ID, GET_SERVICE_MST, GET_SERVICE_MST_NOT_MAPPED, GET_SMS_MASTER, GET_SPONSER_BANK_IN, GET_TILES, GET_UPLOADED_AADHAR_DATA_BEFORE_VALIDATION, GET_UPLOADED_EXCEL_AADHAR_DATA, GET_USER_ROLE_MAP_LIST, GET_YEAR_DATA_FOR_BANK_PAY_FILE_GEN, INVALID_AADHAR_DATA, INVALID_BENEFICIARY_DATA, LOGOUT, SAVE_ADHAR_ACCOUNT_MST, SAVE_BILL_BUDGET_MST, SAVE_BILL_DDO_MST, SAVE_BILL_DEPT_MST, SAVE_BILL_DEPT_SCHEME_MST, SAVE_BILL_HOA_MST, SAVE_BILL_SCHEME_MST, SAVE_LOGIN_USER_MST, SAVE_ROLE_MST, SAVE_ROLE_SERVICE_MAP, SAVE_SERVICE_MST, SAVE_SMS_MASTER, SAVE_UPLOADED_AADHAR_DATA, SAVE_USER_ROLE_MAPPING, SAVE_VALIDATED_BULK_BENEFICIARY_DATA, UPDATE_ADHAR_ACCOUNT_MST, UPDATE_BILL_BUDGET_MST, UPDATE_BILL_DDO_MST, UPDATE_BILL_DEPT_MST, UPDATE_BILL_DEPT_SCHEME_MST, UPDATE_BILL_HOA_MST, UPDATE_BILL_SCHEME_MST, UPDATE_LOGIN_USER_MST, UPDATE_ROLE_MST, UPDATE_SERVICE_MST, UPDATE_SMS_MASTER, UPLOAD_EXCEL_AADHAR_DATA, UPLOAD_EXCEL_FILE, VALID_AADHAR_DATA, VALID_BENEFICIARY_DATA, VALIDATE_AADHAR_FILE_DATA, VALIDATE_BENEFICIARY_DATA } from "./AjaxUrl";


class masterService {
  //logout
  logout(refreshToken) {
    return axiosLoaderServices.post(LOGOUT, {}, { params: { "refreshToken": refreshToken } });
  }

  //Side Bar Menu Get Tiles
  getRoleMapTiles(userId) {
    return axiosLoaderServices.get(GET_TILES, { params: { loginUserId: userId } })
  }


  // Role Master

  getRoleMaster() {
    return axiosLoaderServices.get(GET_ROLE_MST);
  }
  getRoleMaxId() {
    return axiosLoaderServices.get(GET_ROLE_MAX_ID);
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
  getUserRoleMappingData(roleId, orgId, orgType) {
    return axiosLoaderServices.get(GET_USER_ROLE_MAP_LIST, { params: { roleId: roleId, orgId: orgId, orgType: orgType } })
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

  // Sms Master
  getSmsMaster() {
    return axiosLoaderServices.get(GET_SMS_MASTER)
  }
  saveSmsMaster(formData) {
    return axiosLoaderServices.post(SAVE_SMS_MASTER, formData)
  }
  updateSmsMaster(smsTemplateID, formData) {
    return axiosLoaderServices.put(UPDATE_SMS_MASTER + smsTemplateID, formData)
  }
  deleteSmsMaster(id) {
    return axiosLoaderServices.delete(DELETE_SMS_MASTER + id)
  }
  // Bill Scheme Master

  getBillSchemeMaster() {
    return axiosLoaderServices.get(GET_BILL_SCHEME_MST);
  }
  SaveBillSchemeMaster(formData) {
    return axiosLoaderServices.post(SAVE_BILL_SCHEME_MST, formData);
  }
  UpdateBillSchemeMaster(schemeId, formData) {
    return axiosLoaderServices.put(UPDATE_BILL_SCHEME_MST + schemeId, formData);
  }
  DeleteBillSchemeMaster(schemeId) {
    return axiosLoaderServices.delete(DELETE_BILL_SCHEME_MST + schemeId);
  }

  // Bill Dept Scheme Master

  getBillSchemeDeptMaster() {
    return axiosLoaderServices.get(GET_BILL_DEPT_SCHEME_MST);
  }
  SaveBillSchemeDeptMaster(formData) {
    return axiosLoaderServices.post(SAVE_BILL_DEPT_SCHEME_MST, formData);
  }
  UpdateBillSchemeDeptMaster(snoMapping, formData) {
    return axiosLoaderServices.put(UPDATE_BILL_DEPT_SCHEME_MST + snoMapping, formData);
  }
  DeleteBillSchemeDeptMaster(id) {
    return axiosLoaderServices.delete(DELETE_BILL_DEPT_SCHEME_MST + id);
  }

  // Fin Year List
  getBillYearList() {
    return axiosLoaderServices.get(GET_BILL_YEAR_LIST);
  }

  // Bill Budget Master

  getBillBudgetMaster() {
    return axiosLoaderServices.get(GET_BILL_BUDGET_MST);
  }
  SaveBillBudgetMaster(formData) {
    return axiosLoaderServices.post(SAVE_BILL_BUDGET_MST, formData);
  }
  UpdateBillBudgetMaster(snoBudget, formData) {
    return axiosLoaderServices.put(UPDATE_BILL_BUDGET_MST + snoBudget, formData);
  }
  DeleteBillBudgetMaster(id) {
    return axiosLoaderServices.delete(DELETE_BILL_BUDGET_MST + id);
  }

  //Adhar Account Master
 
  getSchemesfromMstwithActRelated() {
    return axiosLoaderServices.get(GET_SCHEMES_FROM_WITH_ACT_RELATED);
  }
 
  getAadharAccountMst() {
    return axiosLoaderServices.get(GET_ADHAR_ACCOUNT_MST);
  }
  SaveAadharAccountMst(formData) {
    return axiosLoaderServices.post(SAVE_ADHAR_ACCOUNT_MST, formData);
  }
  UpdateAadharAccountMst(sno, formData) {
    return axiosLoaderServices.put(UPDATE_ADHAR_ACCOUNT_MST + sno, formData);
  }
  DeleteAadharAccountMst(sno) {
    return axiosLoaderServices.delete(DELETE_ADHAR_ACCOUNT_MST + sno);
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

  // Bank Payments ( Aadhar) File Generation

  getDeptDataForBankPayFileGen() {
    return axiosLoaderServices.get(GET_DEPT_DATA_FOR_BANK_PAY_FILE_GEN)
  }

  getSchemeDataForBankPayFileGen(deptId) {
    return axiosLoaderServices.get(GET_SCHEME_DATA_FOR_BANK_PAY_FILE_GEN,{ params: { deptId: deptId } })
  }
  getYearDataForBankPayFileGen(deptId,schemeId) {
    return axiosLoaderServices.get(GET_YEAR_DATA_FOR_BANK_PAY_FILE_GEN,{ params: { deptId: deptId, schemeId:schemeId} })
  }

  getNoOfFilesForBankPayAdharFileGen(deptId,schemeId,yearId) {
    return axiosLoaderServices.get(GET_NO_OF_FILES_FOR_BANK_PAY_ADHAR_FILE_GEN,{ params: { deptId: deptId, schemeId:schemeId,yearId :yearId}})
  }
  getnoOfFilesAfterInsertForBankPayFileGen(deptId,schemeId,yearId) {
    return axiosLoaderServices.get(GET_NO_OF_FILES_AFTER_INSERT,{ params: { deptId: deptId, schemeId:schemeId,yearId :yearId}})
  }
  getFileDownloadForBankPayAdharFileGen(index,deptId,schemeId,yearId) {
    return axiosLoaderServices.get(GET_FILE_DOWNLOAD_FOR_BANK_PAY_ADHAR_FILE_GEN,{ params: { index:index,deptId: deptId, schemeId:schemeId,yearId :yearId}},{ responseType: 'blob' })
  }
  getFileName(deptId,schemeId,yearId) {
    return axiosLoaderServices.get(GET_FILE_NAME,{ params: {deptId: deptId, schemeId:schemeId,yearId :yearId}})
  }
  getMsg() {
    return axiosLoaderServices.get(GET_MSG);
  }

//// Bill Generation 
getBillSchemes() {
  return axiosLoaderServices.get(BILL_SCHEMES);
}

billGenerationDetails(financialYear,schemeId) {
  return axiosLoaderServices.get(BILL_GENERATED_DETAILS,{ params: { financialYear: financialYear, schemeId:schemeId} });
}

billGeneration(formData) {
  return axiosLoaderServices.post(BILL_GENERATION,formData);
}

billPushToCfms(formData){
  return axiosLoaderServices.post(BILL_PUSH_TO_CFMS,formData);
}
billPushToCfmsPd(formData){
  return axiosLoaderServices.post(BILL_PUSH_TO_CFMS_PD,formData);
}
deleteBeneficiaryData(formData){
  return axiosLoaderServices.post(DELETE_BENEFICIARY_DATA,formData)
}
uploadExcelBulkBeneficiaryData(formData){
  return axiosLoaderServices.post(EXCEL_UPLOAD_BULK_BENEFICIARY_DATA,formData)
}
validateBulkBeneficiaryData(formData){
  return axiosLoaderServices.post(VALIDATE_BENEFICIARY_DATA ,formData)
}

getValidBeneficiaryData(deptNo,schemeId,financialYear){
  return axiosLoaderServices.get(VALID_BENEFICIARY_DATA,{params:{deptNo:deptNo,schemeId:schemeId,financialYear: financialYear}})
}
getInValidBeneficiaryData(deptNo,schemeId,financialYear){
  return axiosLoaderServices.get(INVALID_BENEFICIARY_DATA ,{params:{deptNo:deptNo,schemeId:schemeId,financialYear: financialYear}})
}

getBeneficiaryDataUploadStatus(deptNo,schemeId,financialYear){
  return axiosLoaderServices.get(BENEFICIARY_DATA_UPLOAD_STATUS,{params:{deptNo:deptNo,schemeId:schemeId,financialYear: financialYear}})
}
getBeneficiaryDataValidateStatus(deptNo,schemeId,financialYear){
  return axiosLoaderServices.get(BENEFICIARY_DATA_VALIDATED_STATUS ,{params:{deptNo:deptNo,schemeId:schemeId,financialYear: financialYear}})
}

deleteBulkExcelUploadBeneficiaryData(deptNo,schemeId,financialYear){
  return axiosLoaderServices.delete(DELETE_EXCELE_UPLOAD_BULK_BENEFICIARY_DATA ,{params:{deptNo:deptNo,schemeId:schemeId,financialYear: financialYear}})
}
saveValidatedBulkBeneficiaryData(formData){
  return axiosLoaderServices.post(SAVE_VALIDATED_BULK_BENEFICIARY_DATA ,formData)

}


// Bank Pay Aadhar Upload 

uploadExcelAadharData(formData) {
  return axiosLoaderServices.post(UPLOAD_EXCEL_AADHAR_DATA, formData);
}
getUploadedDataBeforeValidation(deptId,schemeId,fyear) {
  return axiosLoaderServices.get(GET_UPLOADED_AADHAR_DATA_BEFORE_VALIDATION,{ params: { deptId: deptId,schemeId: schemeId, fyear: fyear } });
}

validateAadharFileData(deptId,schemeId,fyear) {
  return axiosLoaderServices.get(VALIDATE_AADHAR_FILE_DATA,{ params: { deptId: deptId,schemeId: schemeId, fyear: fyear } });
}
validAadharData(deptId,schemeId,fyear){
  return axiosLoaderServices.get(VALID_AADHAR_DATA,{ params: { deptId: deptId,schemeId: schemeId, fyear: fyear } });
}
inValidAadharData(deptId,schemeId,fyear){
  return axiosLoaderServices.get(INVALID_AADHAR_DATA,{ params: { deptId: deptId,schemeId: schemeId, fyear: fyear } });
}

isAdharDetailsUploadedStatus(deptId,schemeId,fyear) {
  return axiosLoaderServices.get(GET_AADHAR_DETAILS_UPLOADED_STATUS,{ params: { deptId: deptId,schemeId: schemeId, fyear: fyear } })
}
isAdharDetailsValidatedStatus(deptId,schemeId,fyear) {
  return axiosLoaderServices.get(GET_AADHAR_DETAILS_VALIDATED_STATUS,{ params: { deptId: deptId,schemeId: schemeId, fyear: fyear } })
}

saveUploadedAadharData(deptId,schemeId,fyear) {
  return axiosLoaderServices.get(SAVE_UPLOADED_AADHAR_DATA, { params: { deptId: deptId,schemeId: schemeId, fyear: fyear } });
}
deleteTempAadharData(deptId,schemeId,fyear) {
  return axiosLoaderServices.delete(DELETE_TEMP_AADHAR_DATA, { params: { deptId: deptId,schemeId: schemeId, fyear: fyear } });
}

}
export default new masterService();