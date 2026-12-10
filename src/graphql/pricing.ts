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
      cliRoutes {
        blockHeading {
          SubHeading
          description
          heading
        }
        bottomCards {
          heading
          text
        }
        bottomNote
        table {
          designation
          u100_500k
          u100k
          u1m
          u500_1m
        }
      }
      content {
        ... on ComponentCommonFaq {
          blockHeading {
            SubHeading
            description
            heading
          }
          qna {
            answer
            question
          }
        }
        ... on ComponentCommonContactForm {
          action
          buttonText
          subText
        }
        ... on ComponentPricingPricingGrid {
          blockHeading {
            heading
            description
            SubHeading
          }
          tableGrid {
            bottomText
            bottomTextValue
            name
            tableBottomText
            topText
            topTextValue
          }
        }
      }
      cta {
        SubHeading
        heading
        description
        buttons {
          button {
            link
            text
          }
        }
      }
      hero {
        content
        topHeading
        heroButtons {
          button {
            text
            link
          }
        }
        fancyHeading {
          text
        }
        bottomLists {
          text
        }
      }
      cta1 {
        heading
        SubHeading
        buttons {
          button {
            link
            text
          }
        }
        description
      }
      cta2 {
        SubHeading
        description
        heading
        buttons {
          button {
            link
            text
          }
        }
      }
      featureComparison {
        blockHeading {
          SubHeading
          description
          heading
        }
        comparisionTable {
          business {
            provided
            text
          }
          businessPlus {
            provided
            text
          }
          enterprise {
            provided
            text
          }
          enterprisePlus {
            provided
            text
          }
          feature
          growth {
            provided
            text
          }
          starter {
            provided
            text
          }
        }
      }
    }
  }
`;
