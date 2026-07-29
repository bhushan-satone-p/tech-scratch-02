const Disclaimer = () => {
  return (
    <article className="py-12 max-w-360 mx-auto px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0 text-(--policies-text)">
      <div className="max-w-6xl">
        <h1 className="text-3xl sm:text-5xl sm:leading-16 mb-14 text-white">
          Disclaimer
        </h1>
        <p className="text-base sm:text-lg mb-8 text-white">
          By accessing or using this website, you agree to comply with the terms
          set out in this Disclaimer. (Website Name) provides its information
          and Services on an “as-is” basis, without any express or implied
          warranties. We do not make any assurances regarding the accuracy,
          completeness, or reliability of the content available on this website.
        </p>

        {/* ----- ----- limitation of liability ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-lg sm:text-xl font-semibold mb-5 text-white">
            Limitation of Liability
          </h6>
          <p className="text-base sm:text-lg text-white">
            (Website Name) shall not be held responsible for any direct,
            indirect, incidental, consequential, or punitive damages arising
            from your use of the website. This includes, but is not limited to:
          </p>
          <ul className="space-y-6 list-disc list-inside pl-2.5 text-white">
            <li>Errors or inaccuracies in content</li>
            <li>Omissions or delays</li>
            <li>Service interruptions or technical issues</li>
          </ul>
        </section>

        {/* ----- ----- third party links and external content ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-lg sm:text-xl font-semibold mb-5 text-white">
            Third-Party Links and External Content
          </h6>
          <p className="text-base sm:text-lg text-white">
            Our website may include links to third-party websites or external
            content. We do not:
          </p>
          <ul className="space-y-6 list-disc list-inside pl-2.5 text-white">
            <li>Endorse or control such third-party platforms</li>
            <li>
              Guarantee the accuracy, quality, or reliability of external
              content
            </li>
          </ul>
          <p className="text-base sm:text-lg text-white">
            We are not responsible for any loss, damage, or consequences
            resulting from the use of third-party websites, services, or
            content.
          </p>
        </section>

        {/* ----- ----- informational use only ----- ----- */}
        <section className="mb-8">
          <h6 className="text-white mb-5 text-lg sm:text-xl"font-semibold >Informational Use Only</h6>
          <p className="text-base sm:text-lg text-white">
            All information provided on this website is intended solely for
            general informational purposes. It should not be interpreted as
            legal, financial, or professional advice. Users are encouraged to
            seek appropriate professional guidance for specific situations or
            concerns.
          </p>
        </section>

        {/* ----- ----- data security and user responsibility ----- ----- */}
        <section className="mb-8">
          <h6 className="text-white mb-5 text-lg sm:text-xl"font-semibold >
            Data Security and User Responsibility
          </h6>
          <p className="text-base sm:text-lg text-white">
            While reasonable measures are taken to protect user privacy and data
            security, (Website Name) cannot guarantee the security of
            information transmitted over the internet. Users are responsible for
            maintaining safe and secure online practices while accessing the
            website.
          </p>
        </section>

        {/* ----- ----- website content and service changes ----- ----- */}
        <section className="mb-8">
          <h6 className="text-white mb-5 text-lg sm:text-xl"font-semibold >
            Website Content and Service Changes
          </h6>
          <p className="text-base sm:text-lg text-white">
            (Website Name) reserves the right to update, modify, or discontinue
            any part of the website, including content and Services, at any time
            without prior notice. We do not guarantee the availability of any
            specific feature, functionality, or content.
          </p>
        </section>

        {/* ----- ----- references to third party entities ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-lg sm:text-xl font-semibold mb-5 text-white">
            References to Third-Party Entities
          </h6>
          <p className="text-base sm:text-lg text-white">
            Any mention of third-party products, services, or organizations on
            the website does not imply endorsement by (Website Name). We are not
            responsible for:
          </p>
          <ul className="space-y-6 list-disc list-inside pl-2.5 text-white">
            <li>Transactions conducted with third parties</li>
            <li>
              Interactions or agreements between users and external entities
            </li>
          </ul>
        </section>

        {/* ----- ----- user conduct and content ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-lg sm:text-xl font-semibold mb-5 text-white">User Conduct and Content</h6>
          <p className="text-base sm:text-lg text-white">
            Users are solely responsible for their actions and interactions on
            the website. (Website Name) is not liable for user-generated content
            or communications that violate applicable terms of use or policies.
          </p>
        </section>

        {/* ----- ----- contact information ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-lg sm:text-xl font-semibold mb-5 text-white">Contact Information</h6>
          <p className="text-base sm:text-lg text-white">
            If you have any questions, concerns, or require clarification
            regarding this Disclaimer, please contact our customer support team
            at:
          </p>
          <p className="text-base sm:text-lg text-white">(mention email)</p>
        </section>
      </div>
    </article>
  );
};

export default Disclaimer;
