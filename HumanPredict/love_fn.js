    function generateLovePrediction(sun, moon, venus, mars) {
        const status   = answers.q31;
        const trust    = answers.q34 || 5;
        const duration = answers.q32;
        const quality  = answers.q33;
        const comm     = answers.q37;
        const dream    = answers.q38;
        const body     = answers.q39 || 5;
        const ideal    = answers.q36;
        const st       = getSignTraits(sun);
        let paragraphs = [];

        const idealMap = {stable:'q36_opt1', ambitieux:'q36_opt2', drole:'q36_opt3', intellectuel:'q36_opt4', passionne:'q36_opt5'};
        const idealText = ideal ? t(idealMap[ideal] || 'q36_opt1') : t('q36_opt1');
        const openerStr = tPick('love_openers', {
            'venusSign': `<span class="highlight">${venus.sign}</span>`,
            'moon': `<span class="highlight">${moon}</span>`,
            'marsSign': `<span class="highlight">${mars.sign}</span>`,
            'sun': `<span class="highlight">${sun}</span>`,
            'ideal': idealText,
            'st.t': st.traits
        });
        paragraphs.push('<p>' + openerStr + '</p>');

        let current = `<p>`;
        if (status === 'celib' || status === 'separe') {
            if (trust >= 7) {
                current += t('gen.love_single_positive') + ' ';
                current += `Une rencontre significative est pr\u00e9vue d'ici <span class="date-pred">8 \u00e0 15 mois</span>. `;
            } else {
                current += t('gen.love_single_negative') + ' ';
            }
            if (dream === 'rencontre') current += `Votre d\u00e9sir conscient acc\u00e9l\u00e8re ce processus. `;
        } else if (status === 'marie' || status === 'relation') {
            const yrs = duration || '6m-2a';
            const yrLabel = yrs === 'plus10' ? t('gen.love_duration_label_long') : yrs === '5-10a' ? t('gen.love_duration_label_medium') : yrs === '2-5a' ? t('gen.love_duration_label_short') : t('gen.love_duration_label_new');
            current += `${yrLabel} \u2014 ${t('gen.love_reeval')} `;
            if (quality === 'tourmente' || quality === 'rien') {
                current += t('gen.love_couple_crisis') + ' ';
                if (comm === 'excellente' || comm === 'bonne') current += t('gen.love_crisis_comm') + ' ';
                else current += `D'ici <span class="date-pred">12 \u00e0 18 mois</span>, un \u00e9v\u00e9nement forcera la clarification. `;
            } else if (quality === 'epanouissement' || quality === 'securite') {
                current += t('gen.love_couple_solid') + ' ';
                if (dream === 'enfants') current += `La p\u00e9riode <span class="date-pred">printemps-\u00e9t\u00e9 2027</span> est particuli\u00e8rement fertile. `;
            } else {
                current += t('gen.love_passion') + ' ';
                current += t('gen.love_passion_choice') + ' ';
            }
        } else {
            current += t('gen.love_complicated') + ' ';
        }
        current += `</p>`;
        paragraphs.push(current);

        let intimacy = `<p>`;
        if (body >= 7) {
            intimacy += `Vous \u00eates en phase avec votre corps. Cette connexion est un atout majeur. `;
        } else if (body <= 4) {
            intimacy += `Un travail sur l'acceptation de soi transformera votre magn\u00e9tisme d'ici <span class="date-pred">1 an</span>. `;
        } else {
            intimacy += `Votre relation \u00e0 l'intimit\u00e9 \u00e9volue positivement. `;
        }
        if (answers.q35 === 'oui') intimacy += `Votre pass\u00e9 d'infid\u00e9lit\u00e9 m\u00e9rite une introspection honn\u00eate pour ne pas r\u00e9p\u00e9ter ce sch\u00e9ma. `;
        intimacy += `</p>`;
        paragraphs.push(intimacy);

        let future = `<p>`;
        if (status === 'celib' || status === 'separe') {
            if (trust >= 6) future += `Dans 5 ans, vous serez en couple dans une relation qui vous surprendra par sa profondeur. `;
            else future += `Dans 5 ans, vous serez peut-\u00eetre seul(e), mais par choix conscient cette fois. `;
        } else if ((quality === 'tourmente' || quality === 'rien') && (comm === 'difficile' || comm === 'inexistante')) {
            future += `Dans 5 ans, vous serez sorti(e) de cette relation. La douleur sera derri\u00e8re vous. `;
        } else {
            future += `Dans 5 ans, votre relation aura \u00e9volu\u00e9 vers un engagement plus profond ou transform\u00e9 en une amiti\u00e9 solide. `;
        }
        future += t('gen.love_2029') + `</p>`;
        paragraphs.push(future);
        return paragraphs.join('');
    }

