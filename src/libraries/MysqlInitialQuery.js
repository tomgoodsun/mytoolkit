/* eslint-disable */
import MysqlInitialQueryDefine from './MysqlInitialQueryDefine.js';

/**
 * MySQL Initial Query value management class
 */
export default class MysqlInitialQuery {

  /**
   * @constructor
   */
  constructor() {
  }

  /**
   * Get default hosts
   *
   * @param {bool} checkedAny
   * @return {Array.<object>}
   */
  getDefaultHosts(checkedAny = false) {
    let hosts = [];
    MysqlInitialQueryDefine.DEFAULT_HOSTS.forEach(function (item) {
      let disabled = false;
      let host = item.host;
      if (checkedAny) {
        if ('%' != item.host) {
          disabled = true;
          host = 'unchecked-' + item.host;
        }
      }
      hosts.push({
        text: item.description,
        value: host,
        uncheckedValue: 'unchecked-' + item.host,
        disabled: disabled
      });
    });
    return hosts;
  }

  /**
   * Get dafault selected hosts
   *
   * @return {Array.<number>}
   */
  getDefaultHostsSelected() {
    let values = [];
    MysqlInitialQueryDefine.DEFAULT_HOSTS.forEach(function (item) {
      if (item.selected) {
        values.push(item.host);
      }
    });
    return values;
  }

  /**
   * Get lists of charsets
   *
   * @return {Array.<object>}
   */
  getCharsets() {
    let doneList = [];
    let charsets = [];
    MysqlInitialQueryDefine.CHARSETS.forEach(function (item) {
      if (-1 === doneList.indexOf(item.charset)) {
        doneList.push(item.charset);
        charsets.push({
          text: item.charset,
          value: item.charset
        });
      }
    });
    return charsets;
  }

  /**
   * Get default charset
   *
   * @return {string}
   */
  getDefaultCharset() {
    return MysqlInitialQueryDefine.DEFAULT_CHARSET;
  }

  /**
   * Get lists of collations of specified charset
   *
   * @param {string} charset
   * @return {Array.<object>}
   */
  getCollations(charset) {
    let collations = [];
    MysqlInitialQueryDefine.CHARSETS.forEach(function (item) {
      if (charset == item.charset) {
        collations.push({
          text: item.collation,
          value: item.collation
        });
      }
    });
    return collations;
  }

  /**
   * Get default collation
   *
   * @return {string}
   */
  getDefaultCollation() {
    return MysqlInitialQueryDefine.DEFAULT_COLLATION;
  }

  /**
   * Get lists of privileges
   *
   * @return {Array.<object>}
   */
  getPrivileges() {
    let privileges = [];
    MysqlInitialQueryDefine.PRIVILEGES.forEach(function (item) {
      privileges.push({
        text: `${item.privilege} (${item.column})`,
        value: item.privilege
      });
    });
    return privileges;
  }

  /**
   * Get lists of default selected privileges
   *
   * @return {Array.<string>}
   */
  getPrivilegesSelected() {
    let selected = [];
    MysqlInitialQueryDefine.PRIVILEGES.forEach(function (item) {
      if (item.checked) {
        selected.push(item.privilege);
      }
    });
    return selected;
  }

  /**
   * Get lists of selecting all privileges
   *
   * @return {Array.<string>}
   */
  getPrivilegesSelectedAll() {
    let selected = [];
    MysqlInitialQueryDefine.PRIVILEGES.forEach(function (item) {
      selected.push(item.privilege);
    });
    return selected;
  }

  /**
   * Get default form values
   *
   * @return {object}
   */
  getDefaultFormValues() {
    return {
      database: '',
      username: '',
      password: '',
      useNativePassword: '1',
      customHosts: '',
      charsetsSelected: this.getDefaultCharset(),
      charsets: this.getCharsets(),
      collationsSelected: this.getDefaultCollation(),
      collations: this.getCollations(this.getDefaultCharset()),
      hostsSelected: this.getDefaultHostsSelected(),
      hosts: this.getDefaultHosts(),
      privilegesSelected: this.getPrivilegesSelected(),
      privileges: this.getPrivileges(),
    };
  }
}
