import React from 'react'
import { cn, financialCardStyles } from '../assets/dummyStyles'

const FinancialCard = (
    { icon, label, value, additionalContent, borderColor = "", bgColor = "bg-white" }) => 
    (
        <div className={cn(financialCardStyles.card, bgColor, borderColor)}>
        <div className={financialCardStyles.cardHeader}>
            <div className="flex items-start gap-3">
                {icon}
                <div className={financialCardStyles.cardTitleGroup}>
                    <p className={financialCardStyles.cardLabel}>
                        {label}
                    </p>
                    <p className={financialCardStyles.cardValue}>
                        {value}
                    </p>
                </div>
            </div>
        </div>
        {additionalContent ? (
            <div className={financialCardStyles.cardFooter}>
                <div className={financialCardStyles.cardFooterText}>
                    {additionalContent}
                </div>
            </div>
        ) : null}
        </div>
    )

export default FinancialCard
