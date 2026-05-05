const crypto = require('crypto');
const fs = require('fs');
const soap = require('soap');

class XypService {
  constructor(config = {}) {
    this.config = {
      token: config.token || process.env.XYP_TOKEN,
      keyPath: config.keyPath || process.env.XYP_KEY,
      regnum: config.regnum || process.env.REGNUM,
      url: config.url || 'https://xyp.gov.mn/citizen-1.3.0/ws?WSDL',
      urlV2: config.urlV2 || 'https://xyp.gov.mn/legal-entity-1.5.0/ws?WSDL',
      ...config,
    };
  }

  createSignature(accessToken, timestamp) {
    const signData = `${accessToken}.${timestamp}`;
    const sign = crypto.createSign('SHA256');
    sign.update(signData);
    sign.end();

    const key = fs.readFileSync(this.config.keyPath, 'utf8');

    const signature = sign.sign(key, 'base64');

    return {
      accessToken,
      timestamp,
      signature,
    };
  }

  /**
   * Get citizen info by OTP
   * @param {string} otp - OTP code
   * @param {string} timestamp - Timestamp
   * @param {Object} signData - Sign data object
   * @returns {Promise<Object>} - Citizen info
   */
  async getCitizenInfoByOTP(otp, timestamp, signData) {
    const args = {
      request: {
        otp,
        timestamp,
        accessToken: signData.accessToken,
        signature: signData.signature,
      },
    };

    return this._makeSoapRequest('WS101114_citizenInfo', args);
  }

  /**
   * Get citizen info by regnum using Mongolian Government XYP service
   * @param {string} regnum
   * @returns {Promise<Object>} - Citizen info
   */
  async getCitizenInfoByRegnum(regnum) {
    const args = {
      request: {
        regnum,
      },
    };

    return this._makeSoapRequest(
      'WS100101_getCitizenIDCardInfo',
      args,
      'https://xyp.gov.mn/citizen-1.3.0/ws?WSDL',
    );
  }

  /**
   * Get legal entity from regnum using Mongolian Government XYP service
   * Хуулийн этгээдийн үндсэн мэдээлэл авах сервис - WS100324_legalEntityGeneralInfo
   * Api endpoint - https://xyp.gov.mn/legal-entity-1.5.0/ws?WSDL
   * @param {string} legalEntityNumber
   * @returns {Promise<Object>} - Legal entity info
   */
  async getLegalEntityGeneralInfo(legalEntityNumber, regnum) {
    const args = {
      request: {
        legalEntityNumber,
        regnum,
      },
    };

    return this._makeSoapRequest(
      'WS100324_legalEntityGeneralInfo',
      args,
      'https://xyp.gov.mn/legal-entity-1.3.0/ws?WSDL',
    );
  }

  async getLegalEntityInfoWithRegnum(legalEntityNumber, regnum) {
    const args = {
      request: {
        legalEntityNumber,
        regnum,
      },
    };

    return this._makeSoapRequest(
      'WS100307_getLegalEntityInfoWithRegnum',
      args,
      'https://xyp.gov.mn/legal-entity-1.3.0/ws?WSDL',
    );
  }

  async getLegalEntityInfo(legalEntityNumber) {
    const args = {
      request: {
        legalEntityNumber,
      },
    };

    return this._makeSoapRequest(
      'WS100301_getLegalEntityInfo',
      args,
      'https://xyp.gov.mn/legal-entity-1.5.0/ws?WSDL',
    );
  }

  async _makeSoapRequest(methodName, args, url = this.config.url) {
    return new Promise((resolve, reject) => {
      const timestamp = Math.floor(+new Date() / 1000);
      const signData = this.createSignature(this.config.token, timestamp);

      soap.createClient(url, { endpoint: url }, (err, client) => {
        if (err) {
          return reject(err);
        }

        client.addHttpHeader('accessToken', signData.accessToken);
        client.addHttpHeader('timeStamp', signData.timestamp.toString());
        client.addHttpHeader('signature', signData.signature);

        if (typeof client[methodName] !== 'function') {
          return reject(
            new Error(`Method ${methodName} not found in SOAP client`),
          );
        }

        client[methodName](args, (err, result) => {
          if (err) {
            console.log(err);
            return reject(err);
          }

          console.log('result: ', result);

          resolve(result);
        });
      });
    });
  }
}

module.exports = XypService;
