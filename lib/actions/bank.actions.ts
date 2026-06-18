'use server';

import { plaidClient } from '../plaid';
import { CountryCode, Products } from 'plaid';
import { createClient } from '@/lib/server';
import { revalidatePath } from 'next/cache';

export const createLinkToken = async (user: User) => {
  try {
    const tokenParams = {
      user: {
        client_user_id: user.id,
      },
      client_name: `${user.first_name} ${user.last_name}`,
      products: ['auth', 'transactions'] as Products[],
      language: 'en',
      country_codes: ['US'] as CountryCode[],
    };

    const response = await plaidClient.linkTokenCreate(tokenParams);

    return JSON.parse(JSON.stringify({ linkToken: response.data.link_token }));
  } catch (error) {
    console.error("Error creating Plaid Link token", error);
  }
}

export const exchangePublicToken = async ({ publicToken, user }: exchangePublicTokenProps) => {
  try {
    // 1. Exchange public token for access token and item ID
    const response = await plaidClient.itemPublicTokenExchange({
      public_token: publicToken,
    });

    const accessToken = response.data.access_token;
    const itemId = response.data.item_id;
    
    // 2. Get account information from Plaid using the access token
    const accountsResponse = await plaidClient.accountsGet({
      access_token: accessToken,
    });

    const accountData = accountsResponse.data.accounts[0];

    // 3. Create a processor token for Dwolla (to do later)
    // const request: ProcessorTokenCreateRequest = {
    //   access_token: accessToken,
    //   account_id: accountData.account_id,
    //   processor: 'dwolla' as ProcessorTokenCreateRequestProcessorEnum,
    // };
    // const processorTokenResponse = await plaidClient.processorTokenCreate(request);
    // const processorToken = processorTokenResponse.data.processor_token;

    // 4. Save the bank to the Supabase database
    const supabase = await createClient();

    const { error } = await supabase.from('banks').insert({
      user_id: user.id,
      bank_id: itemId,
      account_id: accountData.account_id,
      access_token: accessToken,
      funding_source_url: 'N/A', // Set later with Dwolla
      shareable_id: Buffer.from(accountData.account_id).toString('base64'),
    });

    if(error) throw error;

    revalidatePath("/");

    return JSON.parse(JSON.stringify({
      publicTokenExchange: "complete",
    }));

  } catch (error) {
    console.error("An error occurred while exchanging token:", error);
  }
}

export const getBanks = async ({ userId }: { userId: string }) => {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('banks')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;
    return JSON.parse(JSON.stringify(data));
  } catch (error) {
    console.error("Error fetching banks", error);
    return null;
  }
}
