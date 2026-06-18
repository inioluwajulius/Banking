import { Client, Databases } from 'node-appwrite';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

async function setupAppwrite() {
  const { NEXT_PUBLIC_APPWRITE_ENDPOINT, NEXT_PUBLIC_APPWRITE_PROJECT, APPWRITE_SECRET } = process.env;

  if (!NEXT_PUBLIC_APPWRITE_ENDPOINT || !NEXT_PUBLIC_APPWRITE_PROJECT || !APPWRITE_SECRET) {
    console.error("Missing Appwrite environment variables in .env.local");
    process.exit(1);
  }

  const client = new Client()
    .setEndpoint(NEXT_PUBLIC_APPWRITE_ENDPOINT)
    .setProject(NEXT_PUBLIC_APPWRITE_PROJECT)
    .setKey(APPWRITE_SECRET);

  const databases = new Databases(client);

  try {
    console.log("Creating database...");
    const db = await databases.create('banking-db', 'Banking Database');
    const dbId = db.$id;
    console.log(`Database created with ID: ${dbId}`);

    console.log("Creating Users collection...");
    const usersColl = await databases.createCollection(dbId, 'users', 'Users');
    await databases.createStringAttribute(dbId, usersColl.$id, 'email', 100, true);
    await databases.createStringAttribute(dbId, usersColl.$id, 'userId', 100, true);
    await databases.createStringAttribute(dbId, usersColl.$id, 'dwollaCustomerId', 100, false);
    await databases.createStringAttribute(dbId, usersColl.$id, 'dwollaCustomerUrl', 100, false);
    await databases.createStringAttribute(dbId, usersColl.$id, 'firstName', 50, true);
    await databases.createStringAttribute(dbId, usersColl.$id, 'lastName', 50, true);
    await databases.createStringAttribute(dbId, usersColl.$id, 'address1', 100, true);
    await databases.createStringAttribute(dbId, usersColl.$id, 'city', 50, true);
    await databases.createStringAttribute(dbId, usersColl.$id, 'state', 2, true);
    await databases.createStringAttribute(dbId, usersColl.$id, 'postalCode', 10, true);
    await databases.createStringAttribute(dbId, usersColl.$id, 'dateOfBirth', 15, true);
    await databases.createStringAttribute(dbId, usersColl.$id, 'ssn', 10, true);
    console.log(`Users collection ID: ${usersColl.$id}`);

    console.log("Creating Banks collection...");
    const banksColl = await databases.createCollection(dbId, 'banks', 'Banks');
    await databases.createStringAttribute(dbId, banksColl.$id, 'accountId', 100, true);
    await databases.createStringAttribute(dbId, banksColl.$id, 'bankId', 100, true);
    await databases.createStringAttribute(dbId, banksColl.$id, 'accessToken', 100, true);
    await databases.createStringAttribute(dbId, banksColl.$id, 'fundingSourceUrl', 100, true);
    await databases.createStringAttribute(dbId, banksColl.$id, 'userId', 100, true);
    await databases.createStringAttribute(dbId, banksColl.$id, 'shareableId', 100, true);
    console.log(`Banks collection ID: ${banksColl.$id}`);

    console.log("Creating Transactions collection...");
    const txColl = await databases.createCollection(dbId, 'transactions', 'Transactions');
    await databases.createStringAttribute(dbId, txColl.$id, 'name', 100, true);
    await databases.createFloatAttribute(dbId, txColl.$id, 'amount', true);
    await databases.createStringAttribute(dbId, txColl.$id, 'status', 50, true);
    await databases.createStringAttribute(dbId, txColl.$id, 'senderId', 100, true);
    await databases.createStringAttribute(dbId, txColl.$id, 'receiverId', 100, true);
    await databases.createStringAttribute(dbId, txColl.$id, 'senderBankId', 100, true);
    await databases.createStringAttribute(dbId, txColl.$id, 'receiverBankId', 100, true);
    await databases.createStringAttribute(dbId, txColl.$id, 'email', 100, true);
    console.log(`Transactions collection ID: ${txColl.$id}`);

    console.log("✅ Success! Please add these IDs to your .env.local file:");
    console.log(`APPWRITE_DATABASE_ID=${dbId}`);
    console.log(`APPWRITE_USER_COLLECTION_ID=${usersColl.$id}`);
    console.log(`APPWRITE_BANK_COLLECTION_ID=${banksColl.$id}`);
    console.log(`APPWRITE_TRANSACTION_COLLECTION_ID=${txColl.$id}`);

  } catch (error) {
    console.error("Error setting up Appwrite:", error);
  }
}

setupAppwrite();
