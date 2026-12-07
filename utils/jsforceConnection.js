
import { Connection } from 'jsforce';
import { getSalesforceAccessToken } from './jwtAuth.js';

const API_VERSION = '66.0';
let connection = null;
let connectionPromise = null;

export async function getSalesforceConnection() {
     // Reuse existing connection
    if (connection?.accessToken) {
        return connection;
    }

     // Prevent multiple simultaneous authentication requests
    if (connectionPromise) {
        return connectionPromise;
    }

    connectionPromise = (async () => {
        try {
            const token = await getSalesforceAccessToken();

            if (!token?.access_token || !token?.instance_url) {
                throw new Error('Invalid Salesforce access token');
            }

            connection = new Connection({instanceUrl: token.instance_url,accessToken: token.access_token,version: API_VERSION});
            return connection;

        } 
        catch (error) {
            connection = null;
            throw error;
        } 
        finally {
            connectionPromise = null;
        }
    })();
    return connectionPromise;
}
