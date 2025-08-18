<?php
class Account {
    private $accountNumber;
    private $holderName;
    private $balance;
    private $type;
    private $transactions = [];

    public function __construct($accountNumber, $holderName, $balance, $type = "Savings") {
        $this->accountNumber = $accountNumber;
        $this->holderName = $holderName;
        $this->balance = $balance;
        $this->type = $type;
        echo "=== Personal Banking System ===<br>";
        echo "Account Created: {$this->accountNumber} - {$this->holderName}<br>";
        echo "Initial Balance: {$this->balance}<br>";
    }

    public function deposit($amount) {
        $this->balance += $amount;
        echo "Deposit of {$amount} successful. New balance: {$this->balance}<br>";
        $this->transactions[] = ["type" => "Deposit", "amount" => $amount, "balance" => $this->balance];
    }

    public function withdraw($amount) {
        if ($amount > $this->balance) $amount = $this->balance; // avoid negative balance
        $this->balance -= $amount;
        echo "Withdrawal of {$amount} successful. New balance: {$this->balance}<br>";
        $this->transactions[] = ["type" => "Withdraw", "amount" => $amount, "balance" => $this->balance];
    }

    public function showAccountInfo() {
        echo "=== Account Information ===<br>";
        echo "Account Number: {$this->accountNumber}<br>";
        echo "Account Holder: {$this->holderName}<br>";
        echo "Account Type: {$this->type}<br>";
        echo "Current Balance: {$this->balance}<br>";
    }

    public function showTransactions() {
        echo "=== Transaction History ===<br>";
        foreach ($this->transactions as $i => $t) {
            echo ($i + 1) . ". {$t['type']}: "
                 . (($t['type'] == "Deposit") ? "+" : "-")
                 . abs($t['amount'])
                 . " (Balance: {$t['balance']})<br>";
        }
    }
}

$acc1 = new Account("ACC001", "Alice Johnson", 1500.75);
$acc1->deposit(200.50);
$acc1->withdraw(100.00);
$acc1->showAccountInfo();
$acc1->showTransactions();
?>
