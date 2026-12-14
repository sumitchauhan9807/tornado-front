import { gql } from '@apollo/client';

export const NAVIGATION_QUERY = gql`
  query Navigation {
    navigation {
      links {
        type
        name
        link
        dropdowns {
          svg
          id
          desc
          name
          link
          subDropdowns {
            svg
            name
            link
            desc
          }
        }
      }
      logo {
        height
        width
        logo {
          url
        }
      }
      preHeader {
        countrySwitch {
          name
          flag
        }
        Phonenumber
        leftText1
        leftText2
        leftText3
      }
    }
  }
`;
