const GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const COMPATIBILITY_MAP = {
    "O-": ["O-"],
    "O+": ["O+", "O-"],
    "A-": ["A-", "O-"],
    "A+": ["A+", "A-", "O+", "O-"],
    "B-": ["B-", "O-"],
    "B+": ["B+", "B-", "O+", "O-"],
    "AB-": ["AB-", "A-", "B-", "O-"],
    "AB+": ["AB+", "AB-", "A+", "A-", "B+", "B-", "O+", "O-"]
};

const today = () => {
    return new Date().toLocaleDateString("en-CA");
};

const daysBetween = (fromDate, toDate) => {
    const start = new Date(fromDate + "T00:00:00");
    const end = new Date(toDate + "T00:00:00");
    return Math.floor((end - start) / 86400000);
};

const age = (dob) => {
    if (!dob) return 0;
    const birth = new Date(dob + "T00:00:00");
    const now = new Date(today() + "T00:00:00");
    let years = now.getFullYear() - birth.getFullYear();
    const monthDiff = now.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) {
        years--;
    }
    return years;
};

const nextEligibleDate = (donor, gapDays = 90) => {
    const donorAge = age(donor.dateOfBirth);
    if (donorAge < 18) {
        const birth = new Date(donor.dateOfBirth + "T00:00:00");
        birth.setFullYear(birth.getFullYear() + 18);
        return birth.toLocaleDateString("en-CA");
    }
    if (donorAge > 65) {
        return null;
    }
    if (donor.lastDonationDate) {
        const last = new Date(donor.lastDonationDate + "T00:00:00");
        last.setDate(last.getDate() + Number(gapDays));
        const target = last.toLocaleDateString("en-CA");
        if (target > today()) {
            return target;
        }
    }
    return today();
};

const isEligible = (donor, gapDays = 90) => {
    const donorAge = age(donor.dateOfBirth);
    if (donorAge < 18) {
        return {
            eligible: false,
            reason: "Donor must be at least 18 years old",
            nextEligibleDate: nextEligibleDate(donor, gapDays)
        };
    }
    if (donorAge > 65) {
        return {
            eligible: false,
            reason: "Donor must be 65 years old or younger",
            nextEligibleDate: null
        };
    }
    if (donor.lastDonationDate) {
        const diff = daysBetween(donor.lastDonationDate, today());
        if (diff < Number(gapDays)) {
            const remaining = Number(gapDays) - diff;
            return {
                eligible: false,
                reason: `Donor must wait ${gapDays} days between donations (${remaining} days remaining)`,
                nextEligibleDate: nextEligibleDate(donor, gapDays)
            };
        }
    }
    return {
        eligible: true,
        reason: "",
        nextEligibleDate: today()
    };
};

module.exports = {
    GROUPS,
    COMPATIBILITY_MAP,
    today,
    daysBetween,
    age,
    nextEligibleDate,
    isEligible
};
