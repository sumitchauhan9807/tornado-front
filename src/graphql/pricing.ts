import { gql } from '@apollo/client';

export const PRICING_QUERY = gql`
  query Test {
  test {
    documentId
    pbxPlans {
      blockHeading {
        SubHeading
        description
        heading
      }
      plans {
        country
        flag
        has_landline
        plan {
          landline_mobile_price
          landline_price
          minutes_included
          overage
          plan_type
          price
          plus
        }
      }
    }
  }
}
`;
