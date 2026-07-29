const PrivacyPolicy = () => {
  return (
    <article className="py-12 max-w-360 mx-auto px-6 xs:px-12 sm:px-16 lg:px-18 2xl:px-0 text-(--policies-text)">
      <div className="max-w-6xl">
        <h1 className="text-3xl sm:text-5xl sm:leading-16 mb-14 text-white">
          Your Privacy Matters. Here's <br /> How We Protect It.
        </h1>

      {/* ----- ----- content section ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-lg sm:text-xl font-semibold mb-5 text-white">Privacy Policy</h6>
          <p className="text-base sm:text-lg text-white">
            This Privacy Policy is provided by (Company Name), the operator of
            (Website Name), to clarify how we collect, utilize, protect, and
            manage your personal information. By accessing or using (Website
            Name), you accept and agree to the practices set forth in this
            policy.
          </p>
          <p className="text-base sm:text-lg text-white">
            In this document, the words “we,” “us,” or “our” refer to (Company
            Name), while “you,” “your,” “user,” or “users” designate anyone
            accessing or utilizing the services available on (Website Name). We
            recommend you review this policy thoroughly to understand the ways
            in which your data is handled
          </p>
          <p className="text-base sm:text-lg text-white">
            Your ongoing use of our platform implies your consent to this
            Privacy Policies terms.
          </p>
        </section>

        {/* ----- ----- introduction ----- ----- */}
        <section className="mb-8">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semibold">
            1. Introduction
          </h6>
          <p className="text-base sm:text-lg text-white">
            This Privacy Policy governs all users of our website, apps, and
            related services (collectively called “Services”). By using or
            visiting our Services, you agree to the collection and handling of
            your data as explained here. We prioritize protecting your privacy
            and maintaining transparency about how your data is processed.
          </p>
        </section>

        {/* ----- ----- information we collect ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semiboldl">
            2. Information We Collect
          </h6>
          <p className="text-base sm:text-lg text-white">
            We may gather the following categories of information:
          </p>
          <ul className="space-y-6 list-disc list-inside pl-2.5 text-white">
            <li>
              Personal Information: Includes your name, email, phone number,
              company information, billing details, and payment data submitted
              through forms, registrations, or subscriptions.
            </li>
            <li>
              Technical Data: Such as IP address, browser type, device
              information, operating system, access times, and pages you visit.
            </li>
            <li>
              Usage Information: Covers interaction details, preferences,
              support requests, and navigation behavior on our platforms.
            </li>
          </ul>
          <p className="text-base sm:text-lg text-white">
            Cookies & Tracking Data: As detailed in the section “Cookies and
            Tracking Technologies” below.
          </p>
          <p className="text-base sm:text-lg text-white">
            While you can choose to withhold some data, this might restrict your
            ability to fully use certain features of our Services.
          </p>
        </section>

        {/* ----- ----- how we use your information ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semibold">
            3. How We Use Your Information
          </h6>
          <p className="text-base sm:text-lg text-white">Your data is utilized to:</p>
          <ul className="space-y-6 list-disc list-inside pl-2.5 text-white">
            <li>Deliver and maintain our Services efficiently.</li>
            <li>
              Respond to inquiries, handle support, and process transactions.
            </li>
            <li>Customize your experience and suggest relevant features.</li>
            <li>Enhance website design, functionality, and content.</li>
            <li>
              Send service updates, marketing communications (only if you
              consent), and administrative notices.
            </li>
            <li>Fulfill legal duties and enforce our terms.</li>
          </ul>
        </section>

        {/* ----- ----- how we share your information ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semibold">
            4. How We Share Your Information
          </h6>
          <p className="text-base sm:text-lg text-white">
            We do not sell your personal data. However, we may disclose your
            information to:
          </p>
          <ul className="space-y-6 list-disc list-inside pl-2.5 text-white">
            <li>
              Service Providers: Third parties who assist us in operating our
              business, including cloud hosting, analytics, and payment
              processors.
            </li>
            <li>
              Affiliates and Partners: Entities collaborating with us to improve
              services, under strict confidentiality agreements.
            </li>
            <li>Legal Authorities: When required by law or legal processes.</li>
            <li>
              Successors: In the event of mergers, acquisitions, or asset
              transfers, your data may be shared with the acquiring entity.
            </li>
          </ul>
          <p className="text-base sm:text-lg text-white">
            All third parties are obligated to use your data solely for
            designated purposes and in line with this policy.
          </p>
        </section>

        {/* ----- ----- cookies and tracking technologies ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semibold">
            5. Cookies and Tracking Technologies
          </h6>
          <p className="text-base sm:text-lg text-white">
            We employ cookies and similar tracking tools (including web beacons
            and pixels) to:
          </p>
          <ul className="space-y-6 list-disc list-inside pl-2.5 text-white">
            <li>Retain user preferences.</li>
            <li>Analyze traffic and usage trends.</li>
            <li>Improve your browsing experience.</li>
            <li>Support essential website functions.</li>
          </ul>
          <p className="text-base sm:text-lg text-white">
            You may control cookie settings through your browser. Disabling
            cookies could impair site functionality or performance.
          </p>
        </section>

        {/* ----- ----- data retention ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semibold">
            6. Data Retention
          </h6>
          <p className="text-base sm:text-lg text-white">
            Your personal data is kept only as long as necessary to:
          </p>
          <ul className="space-y-6 list-disc list-inside pl-2.5 text-white">
            <li>Provide the services you requested.</li>
            <li>Comply with legal and contractual requirements.</li>
            <li>Resolve disputes and enforce agreements.</li>
          </ul>
          <p className="text-base sm:text-lg text-white">
            In general, personal data is retained between 8 and 12 months unless
            extended storage is mandated by legal or business necessities.
          </p>
        </section>

        {/* ----- ----- data security ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semibold">
            7. Data Security
          </h6>
          <p className="text-base sm:text-lg text-white">
            We apply industry-standard protections to safeguard your information
            from unauthorized access, alteration, disclosure, or destruction,
            including:
          </p>
          <ul className="space-y-6 list-disc list-inside pl-2.5 text-white">
            <li>SSL encryption during data transmission.</li>
            <li>Secure servers and firewall protections.</li>
            <li>Access controls and monitoring systems.</li>
          </ul>
          <p className="text-base sm:text-lg text-white">
            Still, no online system is completely secure. Users share data at
            their own risk and are advised to use strong passwords and secure
            devices.
          </p>
        </section>

        {/* ----- ----- user rights and choices ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semibold">
            8. User Rights and Choices
          </h6>
          <p className="text-base sm:text-lg text-white">You are entitled to:</p>
          <ul className="space-y-6 list-disc list-inside pl-2.5 text-white">
            <li>Access personal information we hold about you.</li>
            <li>Correct or update any inaccurate data.</li>
            <li>
              Request deletion or limitation of processing under specific
              conditions.
            </li>
            <li>Opt out of non-essential communications.</li>
            <li>Withdraw your consent where applicable.</li>
          </ul>
          <p className="text-base sm:text-lg text-white">
            For assistance with these rights, please reach out to us at (mention
            email).
          </p>
        </section>

        {/* ----- ----- third party services ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semibold">
            9. Third-Party Services
          </h6>
          <p className="text-base sm:text-lg text-white">
            We may link to third-party websites or use external tools like
            payment processors or analytics platforms. These third parties
            operate independently and follow their own privacy guidelines, for
            which we hold no responsibility.
          </p>
        </section>

        {/* ----- ----- children's privacy ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semibold">
            10. Children’s Privacy
          </h6>
          <p className="text-base sm:text-lg text-white">
            Our Services are not intended for anyone under 18 years old. We do
            not knowingly collect personal data from children. If we discover
            any data collected from minors without parental consent, we will
            promptly delete it.
          </p>
          <p className="text-base sm:text-lg text-white">
            Parents and guardians are encouraged to monitor and guide children’s
            online use. If you suspect your child has shared personal data with
            us, please contact us immediately. We are committed to safeguarding
            minors’ privacy and safety on our platform.
          </p>
        </section>

        {/* ----- ----- changes to this privacy policy ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semibold">
            11. Changes to This Privacy Policy
          </h6>
          <p className="text-base sm:text-lg text-white">
            We may revise this Privacy Policy periodically to reflect updates in
            practices, services, or legal obligations. Significant changes will
            be communicated by updating the “Effective Date” and providing clear
            notices on our website or via email when appropriate.
          </p>
        </section>

        {/* ----- ----- consent ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semibold">12. Consent</h6>
          <p className="text-base sm:text-lg text-white">
            By continuing to use our Services, you consent to the collection,
            use, and sharing of your personal data as described in this Privacy
            Policy. If you disagree with these terms, please refrain from using
            our Services.
          </p>
        </section>

        {/* ----- ----- contact us ----- ----- */}
        <section className="mb-8 space-y-6">
          <h6 className="text-white mb-5 text-lg sm:text-xl font-semibold">13. Contact Us</h6>
          <p className="text-base sm:text-lg text-white">
            For questions, concerns, or requests regarding this Privacy Policy
            or data handling, please contact us at:
          </p>
          <p className="text-base sm:text-lg text-white">(mention email)</p>
        </section>
      </div>
    </article>
  );
};

export default PrivacyPolicy;
